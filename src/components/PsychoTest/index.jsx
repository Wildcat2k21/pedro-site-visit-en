import './index.css';
import { useRef, useState } from 'react';
import NoticeBlock from './NoticeBlock.jsx';
import ResultsList from './ResultsList.jsx';
import { runAllModels } from '@utils/models.js';
import { openModal } from '@store/modalSlice';
import { useDispatch } from 'react-redux';

// -----------------------------------------------------
// Реактовый компонент (UI)
// -----------------------------------------------------
export default function PsychoTest() {
  const uploadFileRef = useRef(null);
  const [uploadedImgURL, setupLoadedImgURL] = useState('');
  const [results, setResults] = useState([]);

  const onButtonClick = () => uploadFileRef.current.click();
  const dispatch = useDispatch();

  const uploadHandler = async (e) => {
    if (results.length) {
      setResults([]);
    }

    const file = e.target.files?.[0];
    if (!file) return;
    setupLoadedImgURL(URL.createObjectURL(file));

    const reader = new FileReader();
    reader.onload = async () => {
      const imageUrl = reader.result;
      const res = await runAllModels(imageUrl, false); // <-- Бизнес-логика вынесена ниже

      // Получаем результаты классификатора
      const clsOut = res[0].data;
      const fixClsOut = clsOut.map((val) => Math.round(val));

      const [
        correct,
        shortText,
        badZoom,
        badOrient,
        badAngle,
        forceBlur,
        glimmer,
      ] = fixClsOut;

      let message = '';
      if (shortText === 1) {
        message = '🚫 Insufficient text volume for analysis';
      } else if (badZoom === 1) {
        message = '🚫 The scale of the photo is too close and too far away';
      } else if (badOrient === 1) {
        message = '🚫 The photo is rotated 90 degrees';
      } else if (badAngle === 1) {
        message = '🚫 The angle of the photo is too steep';
      } else if (forceBlur === 1) {
        message = '🚫 The photo is too blurry';
      } else if (glimmer === 1) {
        message = '🚫 The photo is too dim';
      } else if (correct === 1) {
        message = '✅ The image is suitable for analysis';
      } else {
        message = '❓ The image is not recognized.';
      }

      dispatch(openModal(message));
      if (correct === 0) return;

      setResults(res);
    };
    reader.readAsDataURL(file);
  };

  const btnClass =
    'psycho-test__decorated-btn' +
    (uploadedImgURL ? ' psycho-test__decorated-btn--selected' : '');

  return (
    <div className="psycho-test">
      <NoticeBlock />
      {uploadedImgURL && (
        <img
          className="psycho-test__uploaded-img"
          src={uploadedImgURL}
          alt="uploaded-img"
        />
      )}
      <button className={btnClass} onClick={onButtonClick}>
        {uploadedImgURL ? 'Choose another 🔁' : 'Upload image'}
        <input
          type="file"
          accept="image/*"
          ref={uploadFileRef}
          onChange={uploadHandler}
          style={{ display: 'none' }}
        />
      </button>
      {results.length > 0 && <ResultsList results={results} />}
    </div>
  );
}
