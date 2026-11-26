function ImageCard() {
  return (
    <div className="image-card">
      <h2>Une belle image</h2>

      <img
        src="https://picsum.photos/200"
        alt="Image"
        style={{
          width: "200px",
          borderRadius: "10px"
        }}
      />

      <p>
        Cette image est affichée dans une carte avec un titre et une description.
      </p>
    </div>
  );
}

export default ImageCard;