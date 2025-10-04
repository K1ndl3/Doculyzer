import { useRef, useState } from 'react'
import './PDFInput.css'
function PDFInput() {
    const inputRef = useRef()
    const [file, setFile] = useState('');

    const handleFileChange = (e) => {
        setFile(e.target.files[0]);
    }

    return (<>
        <div className="PDFInput-container">
            <input className='file-system-selector'
                   type="file"
                   placeholder='upload a file'
                   accept='.pdf'
                   onChange={handleFileChange}
                    />
            {file}
        </div>
    </>)
}

export default PDFInput