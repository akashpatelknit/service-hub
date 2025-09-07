import React, { createContext, useContext, useState, useCallback } from 'react';
import { Drawer } from 'antd';

const DrawerContext = createContext(null);

export const useDrawer = () => {
  return useContext(DrawerContext);
};

export const DrawerProvider = ({ children }) => {
  const [drawerState, setDrawerState] = useState({
    open: false,
    title: '',
    content: null,
    width: 480,
  });

  const openDrawer = useCallback((title, content, width = 480) => {
    setDrawerState({ open: true, title, content, width });
  }, []);

  const closeDrawer = useCallback(() => {
    setDrawerState((prev) => ({ ...prev, open: false }));
  }, []);

  return (
    <DrawerContext.Provider value={{ openDrawer, closeDrawer }}>
      {children}

      {/* Global Drawer */}
      <Drawer
        title={drawerState.title}
        placement="left"
        width={drawerState.width}
        onClose={closeDrawer}
        open={drawerState.open}
        destroyOnClose
      >
        {drawerState.content}
      </Drawer>
    </DrawerContext.Provider>
  );
};
