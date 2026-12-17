import React from 'react';
import {
  YMapComponentsProvider,
  YMap,
  YMapDefaultSchemeLayer,
  YMapDefaultFeaturesLayer,
  YMapDefaultMarker,
} from '@zhilibyli/react-compiler-yandex-maps';

export interface MapPoint {
  x: number;
  y: number;
}

export interface YandexMapProps {
  apiKey: string;
  pointA?: MapPoint | null;
  pointB?: MapPoint | null;
  center?: [number, number];
  zoom?: number;
}

export const YandexMap: React.FC<YandexMapProps> = ({
  apiKey,
  pointA,
  pointB,
  center,
  zoom = 10,
}) => {

  const defaultCenter: [number, number] = center
    ? center
    : pointA && pointB
      ? [(pointA.x + pointB.x) / 2, (pointA.y + pointB.y) / 2]
      : pointA
        ? [pointA.x, pointA.y]
        : [37.6173, 55.7558];

  return (
    <YMapComponentsProvider apiKey={apiKey}>
      <YMap location={{ center: defaultCenter, zoom }}>
        <YMapDefaultSchemeLayer />
        <YMapDefaultFeaturesLayer />

        {pointA && (
          <YMapDefaultMarker
            coordinates={[pointA.x, pointA.y]}
            title="Точка A"
          />
        )}
        {pointB && (
          <YMapDefaultMarker
            coordinates={[pointB.x, pointB.y]}
            title="Точка B"
          />
        )}
      </YMap>
    </YMapComponentsProvider>
  );
};