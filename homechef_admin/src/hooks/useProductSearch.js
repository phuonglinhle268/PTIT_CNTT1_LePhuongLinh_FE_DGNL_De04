import { useEffect, useState, useCallback } from 'react';
import axios from 'axios';
import api from '../api/axiosClient.js';

export default function useProductSearch(params = {}, reloadKey = 0) {
  const [data, setData] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [localReload, setLocalReload] = useState(0);

  const reload = useCallback(() => {
    setLocalReload((prev) => prev + 1);
  }, []);

  const q = params.q;
  const category = params.category;
  const status = params.status;
  const page = params.page;
  const limit = params.limit || 15;

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);

    const queryParams = {
      page: page || 1,
      limit,
    };
    if (typeof q === 'string' && q.trim()) {
      queryParams.q = q.trim();
    }
    if (category) {
      queryParams.category = category;
    }
    if (status) {
      queryParams.status = status;
    }

    api
      .get('/products', {
        params: queryParams,
        signal: controller.signal,
      })
      .then((res) => {
        setData(res.data?.data || []);
        setTotal(res.data?.total ?? 0);
      })
      .catch((err) => {
        if (axios.isCancel(err) || err.code === 'ERR_CANCELED' || controller.signal.aborted) {
          return;
        }
        setError(err.response?.data?.message ?? err.message ?? 'Lỗi tải dữ liệu');
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    return () => {
      controller.abort();
    };
  }, [q, category, status, page, limit, reloadKey, localReload]);

  return { data, total, loading, error, reload };
}
