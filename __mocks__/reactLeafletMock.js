// Mock básico para evitar errores de react-leaflet en entorno de test
import React from "react";

export const MapContainer = ({ children }) => <div>{children}</div>;
export const TileLayer = () => <div>TileLayer Mock</div>;
export const Marker = () => <div>Marker Mock</div>;
export const Popup = ({ children }) => <div>{children}</div>;
