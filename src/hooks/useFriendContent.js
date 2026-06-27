import { useEffect, useState } from 'react';
import { getFriendContent } from '../data/friends';

export const useFriendContent = () => {
  const [friendContent, setFriendContent] = useState(() => getFriendContent());

  useEffect(() => {
    const handleContentUpdate = () => setFriendContent(getFriendContent());
    window.addEventListener('friend-content-updated', handleContentUpdate);
    return () => window.removeEventListener('friend-content-updated', handleContentUpdate);
  }, []);

  return [friendContent, setFriendContent];
};
