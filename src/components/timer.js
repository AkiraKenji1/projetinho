'use client';

import { useEffect, useState } from 'react';

export default function Timer() {
  const [segundos, setSegundos] = useState(30);

  useEffect(() => {
    const timer = setInterval(() => {
        
      setSegundos((prevSegundos) => {
        if (prevSegundos === 0) {
          return 30;
        }

        return prevSegundos - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return <div>{segundos}s</div>;
}