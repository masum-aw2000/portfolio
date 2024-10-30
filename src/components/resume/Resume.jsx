import { useState } from "react";

function Resume() {
  const [showModal, setShowModal] = useState(false);

  const openModal = () => setShowModal(true);
  const closeModal = () => setShowModal(false);

  return (
    <div>
      <button onClick={openModal}>Open Resume</button>

      {showModal && (
        <>
          <div className="backdrop" onClick={closeModal}></div>
          <div className="modal">
            <button onClick={closeModal} style={{ alignSelf: "flex-end" }}>
              Close
            </button>
            <div className="iframe-container">
              <iframe
                src="/resume.pdf"
                title="Resume PDF"
                width="100%"
                height="100%"
              />
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default Resume;
