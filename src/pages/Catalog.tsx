import { useEffect } from 'react';
import Hero from '../components/Hero';

function Catalog() {
  useEffect(() => {
    document.title = 'One Piece Catalog';
  }, []);
  return (
    <>
      <Hero title="Character Catalog" label="Your favorite characters">
        Meet the pirates, dreamers, and outlaws of the Grand Line. Every legend starts on the open
        sea.
      </Hero>
    </>
  );
}

export default Catalog;
