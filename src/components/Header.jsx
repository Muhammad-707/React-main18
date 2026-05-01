import React, { useState } from 'react';
import Button from '@mui/material/Button';
import SearchIcon from '@mui/icons-material/Search';
import GridOnIcon from '@mui/icons-material/GridOn';
import PhoneInTalkIcon from '@mui/icons-material/PhoneInTalk';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import Badge from '@mui/material/Badge';
import Navlists from './Navlists';
import { useTranslation } from 'react-i18next';


import i1 from "../assets/Group (4).png"

export default function Header() {
    const [lang, setLang] = useState(
        localStorage.getItem("i18nextLng") || "en"
    );

    const [mobileOpen, setMobileOpen] = useState(false);
    const { t, i18n } = useTranslation();

    function TranslateClick(language) {
        i18n.changeLanguage(language);
        localStorage.setItem("i18nextLng", language);
        setLang(language);
    }

    return (
        <header className="w-full bg-white font-sans">
            <div className="border-b border-gray-200">
                <div className="max-w-[1400px] mx-auto flex justify-between items-center py-3 px-4 md:px-6">

                    <div className="flex items-center gap-2 md:gap-4">
                        <div className="flex items-center gap-2">
                            <img src={i1} alt="" />
                            <span className="font-bold text-lg md:text-xl text-gray-800 tracking-tight">{t("text1")}</span>
                        </div>
                        <div className="hidden sm:block h-6 w-[1px] bg-gray-300 mx-2"></div>
                        <p className="text-gray-500 text-[10px] md:text-xs leading-tight max-w-[100px] md:max-w-none">
                            {t("text2")}
                        </p>
                        <div className='flex gap-2 lg:gap-3 font-semibold'>
                            <button
                                onClick={() => TranslateClick("en")}
                                className={lang === "en" ? "text-[#167FFE]" : "text-gray-400"}
                            >
                                EN
                            </button>
                            <button
                                onClick={() => TranslateClick("ru")}
                                className={lang === "ru" ? "text-[#167FFE]" : "text-gray-400"}
                            >
                                RU
                            </button>
                        </div>
                    </div>

                    <div className="flex items-center gap-4 md:gap-8">
                        <nav className="hidden lg:flex gap-6 text-[#2196f3] text-sm font-medium">
                            <Navlists />
                        </nav>

                        <div className="flex items-center gap-2 text-[#2196f3]">
                            <PhoneInTalkIcon fontSize="small" />
                            <span className="hidden sm:inline font-bold text-gray-800 text-sm md:text-base">8-800-550-01-09</span>
                        </div>

                        <div className="hidden sm:block">
                            <Badge badgeContent={30} color="error" sx={{ '& .MuiBadge-badge': { fontSize: 10, height: 16, minWidth: 16 } }}>
                                <ShoppingCartOutlinedIcon className="text-[#2196f3]" />
                            </Badge>
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-[#f2f2f2]">
                <div className="max-w-[1400px] mx-auto flex items-center gap-2 md:gap-4 py-2 px-4 md:px-6">

                    <div className="hidden md:block">
                        <Button
                            variant="contained"
                            startIcon={<GridOnIcon />}
                            sx={{
                                bgcolor: '#2196f3',
                                borderRadius: 0,
                                px: 3,
                                py: 1,
                                fontSize: '14px',
                                fontWeight: 'bold',
                                '&:hover': { bgcolor: '#1976d2' }
                            }}
                        >
                            {t("text6")}
                        </Button>
                    </div>

                    <div className="flex flex-grow items-center">
                        <input
                            type="text"
                            placeholder={t("text7")}
                            className="w-full h-10 px-4 border border-gray-300 focus:outline-none"
                        />
                        <button className="h-10 px-4 bg-[#2196f3] text-white flex items-center justify-center hover:bg-[#1976d2] transition-colors">
                            <SearchIcon />
                        </button>
                    </div>

                    <div className="hidden sm:flex items-center gap-1 text-[#2196f3] cursor-pointer whitespace-nowrap ml-2">
                        <LocationOnIcon fontSize="small" />
                        <span className="text-gray-800 text-sm">{t("text8")}</span>
                        <ExpandMoreIcon fontSize="small" />
                    </div>
                </div>
            </div>
        </header>
    );
}