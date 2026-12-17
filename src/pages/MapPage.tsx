import { useEffect, useState } from 'react';
import { YandexMap, type MapPoint } from '../ui-kit';

export const MapPage = () => {
  const [points, setPoints] = useState<{ a: MapPoint; b: MapPoint } | null>(null);

  useEffect(() => {
    fetch('/api/coordinates')
      .then(res => res.json())
      .then(data => setPoints({ a: data.pointA, b: data.pointB }));
  }, []);

  return (
    <div style={{ height: '100%', minHeight: 400 }}>
      <YandexMap
        apiKey={import.meta.env.VITE_YMAP_KEY}
        pointA={points?.a}
        pointB={points?.b}
      />
    </div>
  );
};