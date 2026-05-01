import React from 'react';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import PhoneIcon from '@mui/icons-material/Phone';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import ApartmentIcon from '@mui/icons-material/Apartment';
import TelegramIcon from '@mui/icons-material/Telegram';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import InstagramIcon from '@mui/icons-material/Instagram';
import { useTranslation } from 'react-i18next';

import i1 from "../assets/Group (4).png"

const VkIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M15.072 2H8.928C3.84 2 2 3.84 2 8.928v6.144C2 20.16 3.84 22 8.928 22h6.144C20.16 22 22 20.16 22 15.072V8.928C22 3.84 20.16 2 15.072 2zm3.844 14.122h-1.576c-.592 0-.776-.464-1.84-1.536-1.04-1.016-1.392-1.144-1.632-1.144-.336 0-.432.096-.432.56v1.44c0 .448-.144.68-.96.68-1.344 0-2.832-.832-3.888-2.352-1.584-2.224-2.016-3.888-2.016-4.232 0-.256.096-.496.56-.496h1.576c.4 0 .544.208.704.608.768 1.992 2.064 3.736 2.584 3.736.192 0 .288-.08.288-.528v-2.12c-.064-1.12-.656-1.216-.656-1.616 0-.192.16-.384.416-.384h2.48c.352 0 .48.176.48.576v3.088c0 .336.144.448.272.448.24 0 .56-.208 1.392-1.152.88-1 1.232-2.336 1.232-2.336.08-.256.288-.416.592-.416h1.576c.48 0 .592.24.496.576-.192.688-1.792 3.056-1.824 3.12-.176.32-.24.464 0 .784.16.224.736.72 1.12 1.168.704.816 1.248 1.648 1.392 2.16.128.448-.096.68-.576.68z" />
  </svg>
);

export default function Footer() {
    const { t, i18n } = useTranslation();
    
        function TranslateClick(language) {
            i18n.changeLanguage(language);
            localStorage.setItem("i18nextLng", language);
            setLang(language);
        }
  return (
    <footer className="bg-[#1e2126] text-white py-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-2">
            <img src={i1} alt="" />
            <span className="text-xl font-bold tracking-wider uppercase">{t("text1")}</span>
          </div>

          <div className="flex flex-col gap-1">
            <a href="tel:88005500109" className="text-xl font-medium hover:text-blue-400 transition-colors">
              8-800-550-01-09
            </a>
            <a href="mailto:postav.irk@mail.ru" className="text-gray-400 hover:text-white transition-colors">
              postav.irk@mail.ru
            </a>
          </div>

          <div className="flex gap-4 items-center text-blue-500">
            <a href="#" className="hover:text-blue-400 transition-transform hover:scale-110"><TelegramIcon /></a>
            <a href="#" className="hover:text-green-400 transition-transform hover:scale-110"><WhatsAppIcon /></a>
            <a href="#" className="hover:text-blue-300 transition-transform hover:scale-110"><VkIcon /></a>
            <a href="#" className="hover:text-pink-400 transition-transform hover:scale-110"><InstagramIcon /></a>
          </div>

          <p className="text-gray-500 text-sm mt-4">
            {t("text18")}
          </p>
        </div>

        <div className="flex flex-col gap-6 border-l border-gray-700 pl-0 md:pl-12">
          <h4 className="font-bold text-gray-200">{t("text19")}</h4>
          <nav className="flex flex-col gap-4 text-gray-400 text-sm">
            <p className="hover:text-white transition-colors">{t("text20")}</p>
            <p className="hover:text-white transition-colors">{t("text21")}</p>
            <p className="hover:text-white transition-colors">{t("text22")}</p>
            <p className="hover:text-white transition-colors">{t("text23")}</p>
          </nav>
        </div>

        <div className="flex flex-col gap-6">
          <h4 className="font-bold text-gray-200">{t("text24")}</h4>
          <div className="flex flex-col gap-5 text-gray-400 text-sm">
            
            <div className="flex items-start gap-3">
              <LocationOnIcon className="text-blue-500" sx={{ fontSize: 20 }} />
              <span>{t("text25")}</span>
            </div>

            <div className="flex items-center gap-3">
              <PhoneIcon className="text-blue-500" sx={{ fontSize: 20 }} />
              <a href="tel:88005500109" className="hover:text-white transition-colors">8-800-550-01-09</a>
            </div>

            <div className="flex items-start gap-3">
              <AccessTimeIcon className="text-blue-500" sx={{ fontSize: 20 }} />
              <span>{t("text26")}</span>
            </div>

            <div className="flex items-center gap-3">
              <ApartmentIcon className="text-blue-500" sx={{ fontSize: 20 }} />
              <p className="hover:text-white transition-colors border-b border-gray-600 border-dotted">{t("text27")}</p>
            </div>

          </div>
        </div>

      </div>
    </footer>
  );
}