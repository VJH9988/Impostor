
import React from 'react';
import { Slot } from 'expo-router'; 
import { PlayersProvider } from '../PlayersContext';

export default function RootLayout() {
  return (
    <PlayersProvider>
      <Slot />
    </PlayersProvider>
  );
}