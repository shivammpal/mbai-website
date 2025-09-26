import { useEffect } from 'react';

const usePageTitle = (title) => {
  useEffect(() => {
    document.title = `${title} | MBAI 3D Solutions`;
  }, [title]);
};

export default usePageTitle;