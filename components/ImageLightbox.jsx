"use client";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

export default function ImageLightbox({ open, close, slides }) {
  return (
    <Lightbox
      open={open}
      close={close}
      slides={slides}
      styles={{ container: { backgroundColor: "rgba(10, 10, 10, 0.95)" } }}
    />
  );
}
