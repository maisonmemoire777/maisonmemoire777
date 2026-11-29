import { useMemo, useState } from 'react';
import { CURRENT_USER_ID } from '../utils/letterModel';

/**
 * Placeholder identity until authentication exists. The reader and the editor
 * both ask this hook what they are allowed to do, so the partner (read only)
 * rules live in one place.
 */
export function useCurrentUser() {
  const [user] = useState({
    id: CURRENT_USER_ID,
    name: 'Sri',
    role: 'owner',
  });

  const isOwner = user.role === 'owner';

  return useMemo(
    () => ({
      ...user,
      isOwner,
      canModify: isOwner,
      canDelete: isOwner,
    }),
    [user, isOwner],
  );
}

export default useCurrentUser;
