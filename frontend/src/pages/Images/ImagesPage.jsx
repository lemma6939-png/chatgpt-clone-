export default function ImagesPage({
  selectedImage,
  setSelectedImage,
  imageQuestion,
  setImageQuestion,
  imageAnswer,
  handleImageSubmit,
}) {
  return (
    <div className="image-panel">
      <h2>Image Analysis</h2>
      <p>Upload an image and ask a question about it.</p>

      <input
        type="file"
        accept="image/*"
        onChange={(e) => {
          const file = e.target.files[0];
          if (file) {
            setSelectedImage(URL.createObjectURL(file));
          }
        }}
      />

      {selectedImage && (
        <img src={selectedImage} alt="Preview" className="image-preview" />
      )}

      <textarea
        placeholder="Ask something about this image..."
        value={imageQuestion}
        onChange={(e) => setImageQuestion(e.target.value)}
      />

      <button
        className="analyze-btn"
        disabled={!selectedImage || !imageQuestion.trim()}
        onClick={handleImageSubmit}
      >
        Analyze Image
      </button>

      {imageAnswer && (
        <div className="image-answer">
          <h3>AI Response</h3>
          <p>{imageAnswer}</p>
        </div>
      )}
    </div>
  );
}
