import { useEffect, useState } from 'react';
import type { Timesheet } from '../types';
import useRemote from './useRemote';

// The message of the server for the same period, so the report reads the same either way.
const INVERTED_PERIOD = 'End date must not precede start date';

interface Params {
  userIds: string[];
  startDate: string;
  endDate: string;
  scopePath: string;
}

// Loads the timesheet for the given selection. The previous result is kept until the new one
// arrives (no flicker); `fetching` only drives a subtle indicator. `took` is how long the request
// of the shown timesheet took, in milliseconds.
export default function useTimesheet({ userIds, startDate, endDate, scopePath }: Params) {
  const { sendRequest } = useRemote();
  const [timesheet, setTimesheet] = useState<Timesheet | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [fetching, setFetching] = useState(false);
  const [took, setTook] = useState(0);

  const userKey = userIds.join(',');

  useEffect(() => {
    if (!userKey || !startDate || !endDate) {
      // A request still running when the selection empties is cancelled below, so its finally
      // never resets these: nothing is being fetched, and an earlier failure no longer applies.
      setTimesheet(null);
      setFetching(false);
      setError(null);
      return;
    }
    if (startDate > endDate) {
      // A typed date bypasses the min and max of the inputs. The server refuses such a period, so
      // say what it would say without the round trip.
      setTimesheet(null);
      setFetching(false);
      setError(INVERTED_PERIOD);
      return;
    }
    setFetching(true);
    setError(null);
    let cancelled = false;
    const query = new URLSearchParams({
      user_ids: userKey,
      start_date: startDate,
      end_date: endDate,
      scope_path: scopePath,
    });
    const started = performance.now();
    sendRequest({ method: 'GET', url: `/timesheet?${query.toString()}` })
      .then(async (response) => {
        if (!response.ok) {
          const message = await response.json().catch(() => ({}));
          throw new Error(message.message || `Request failed with status ${response.status}`);
        }
        return response.json() as Promise<Timesheet>;
      })
      .then((data) => {
        if (!cancelled) {
          setTimesheet(data);
          setTook(performance.now() - started);
        }
      })
      .catch((e: Error) => !cancelled && setError(e.message))
      .finally(() => !cancelled && setFetching(false));
    return () => {
      cancelled = true;
    };
  }, [sendRequest, userKey, startDate, endDate, scopePath]);

  return { timesheet, error, fetching, took };
}
