'use client';
import Translator from '../commonComponents/Translator';
import { useLanguage } from '../context/LanguageContext';

export default function GuideText({ text }: { text: string }) {
  const { language } = useLanguage();
  return <Translator text={text} targetLang={language} />;
}
