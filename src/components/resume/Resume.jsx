import { useState } from "react";
import { pdfjs, Document, Page } from "react-pdf";
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url
).toString();

const filePath = '/masum-abdulwadud.pdf';

const Resume = () => {
  const [showResume, setShowResume] = useState(false);

  // Handler to toggle resume view
  function toggleResume() {
    setShowResume(!showResume);
  }

  return (
    <div>
      <button onClick={toggleResume}>View Resume</button>
      {showResume && (
        <Document
          file={filePath}
          onLoadError={(error) => console.error("Error loading PDF:", error)}
        >
          <Page pageNumber={1}/>
        </Document>
      )}
    </div>
  );
}

export default Resume;
