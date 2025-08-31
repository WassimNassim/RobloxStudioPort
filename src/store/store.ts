import { configureStore } from '@reduxjs/toolkit';
import projectReducer from './projectSlice';
import sceneReducer from './sceneSlice';
import scriptReducer from './scriptSlice';

export const store = configureStore({
  reducer: {
    project: projectReducer,
    scene: sceneReducer,
    script: scriptReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
