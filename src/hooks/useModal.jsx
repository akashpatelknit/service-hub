import { useCallback, useState } from 'react';

function useModalHandler(initialState = false) {
  const [isVisible, setVisible] = useState(initialState);

  const showModal = useCallback(() => setVisible(true), []);
  const hideModal = useCallback(() => setVisible(false), []);
  const toggleModal = useCallback(() => setVisible((visible) => !visible), []);

  return [isVisible, toggleModal, showModal, hideModal];
}

export default useModalHandler;
