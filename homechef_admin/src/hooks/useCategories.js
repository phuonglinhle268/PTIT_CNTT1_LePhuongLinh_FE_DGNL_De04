import { useEffect, useState } from 'react';
import api from '../api/axiosClient';

function useCategories() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    let ignore = false;
    api
      .get('/categories')
      .then((res) => {if (!ignore) setCategories(res.data);})
      .catch(() => {});
    return () => {
      ignore = true;
    };
  }, []);

  return categories;
}

export default useCategories;