import { SkDaypicker } from '@serhatkaya/daypicker-react';
import { useState } from 'react';

export default function App() {
  const [language, setLanguage] = useState('en');
  const [day, setDay] = useState(1);
  const now = new Date();
  const date = new Date(now.getFullYear(), now.getMonth(), day);
  return <>
    <div className="toolbar">
      <div><small>SELECTED DATE</small><br /><output aria-live="polite">{date.toLocaleDateString(language, { dateStyle: 'long' })}</output></div>
      <select aria-label="Language" value={language} onChange={e => { setDay(1); setLanguage(e.target.value); }}>
        <option value="en">English</option>
        <option value="tr">Türkçe</option>
        <option value="fr">Français</option>
        <option value="de">Deutsch</option>
      </select>
    </div>
    <SkDaypicker language={language} onSelected={e => setDay(e.detail.day)} />
    <p>Drag the timeline or select a day</p>
  </>;
}
