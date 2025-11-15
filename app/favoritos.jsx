// app/favoritos.jsx
// NOTA: Este archivo es necesario para que Expo Router sepa cómo renderizar
// la pantalla de favoritos cuando se navega a la ruta "/favoritos".

import * as React from 'react';
import { DrawerLayoutAndroid } from 'react-native'; // Usamos este solo como referencia
import PantallaFavoritos from '../src/pantallas/PantallaFavoritos';

export default function PaginaFavoritos() {
    // Nota: El Drawer no será funcional desde aquí directamente,
    // pero la navegación desde el Drawer principal sí funcionará.
    // Para una integración completa, se requeriría una estructura de layout más compleja.
    const refDrawer = React.useRef(null);
    const abrirDrawer = () => refDrawer.current?.openDrawer();
    
    return <PantallaFavoritos abrirDrawer={abrirDrawer} />;
}