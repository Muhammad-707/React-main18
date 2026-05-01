import React from 'react';
import Button from '@mui/material/Button';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import { useTranslation } from 'react-i18next';

import i1 from "../assets/tour-1 1 1.png"
import i2 from "../assets/йййй 1 (1).png"
import i3 from "../assets/0b3d8cb55d0a04b48fdb63f6e48021bf-1000x1000 1 (16).png"
import i4 from "../assets/0b3d8cb55d0a04b48fdb63f6e48021bf-1000x1000 1 (17).png"
import i5 from "../assets/0b3d8cb55d0a04b48fdb63f6e48021bf-1000x1000 1 (18).png"
import i6 from "../assets/0b3d8cb55d0a04b48fdb63f6e48021bf-1000x1000 1 (19).png"
import i7 from "../assets/0b3d8cb55d0a04b48fdb63f6e48021bf-1000x1000 1 (20).png"
import i8 from "../assets/0b3d8cb55d0a04b48fdb63f6e48021bf-1000x1000 1 (21).png"
import i9 from "../assets/0b3d8cb55d0a04b48fdb63f6e48021bf-1000x1000 1 (22).png"
import i10 from "../assets/0b3d8cb55d0a04b48fdb63f6e48021bf-1000x1000 1 (23).png"
import i11 from "../assets/0b3d8cb55d0a04b48fdb63f6e48021bf-1000x1000 1 (24).png"
import i12 from "../assets/0b3d8cb55d0a04b48fdb63f6e48021bf-1000x1000 1 (25).png"
import i13 from "../assets/0b3d8cb55d0a04b48fdb63f6e48021bf-1000x1000 1 (26).png"
import i14 from "../assets/0b3d8cb55d0a04b48fdb63f6e48021bf-1000x1000 1 (27).png"
import i15 from "../assets/0b3d8cb55d0a04b48fdb63f6e48021bf-1000x1000 1 (28).png"
import i16 from "../assets/0b3d8cb55d0a04b48fdb63f6e48021bf-1000x1000 1 (29).png"
import i17 from "../assets/0b3d8cb55d0a04b48fdb63f6e48021bf-1000x1000 1 (30).png"
import i18 from "../assets/0b3d8cb55d0a04b48fdb63f6e48021bf-1000x1000 1 (31).png"

import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';

const ProductCard = ({ img, title, price }) => (
    <div className="bg-white border border-gray-200 min-w-[300px] p-4 flex flex-col h-full hover:shadow-lg transition-all group">
        <div className="w-full h-44 flex items-center justify-center mb-4 overflow-hidden">
            <img src={img} alt={title} className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform" />
        </div>

        {/* Индикаторы (как на скриншоте) */}
        <div className="flex gap-1 mb-3 justify-center">
            <div className="h-[2px] w-5 bg-blue-500"></div>
            <div className="h-[2px] w-5 bg-gray-200"></div>
            <div className="h-[2px] w-5 bg-gray-200"></div>
            <div className="h-[2px] w-5 bg-gray-200"></div>
        </div>

        {/* Заголовок */}
        <h3 className="text-[13px] text-gray-700 text-center mb-3 h-10 overflow-hidden line-clamp-2">
            {title}
        </h3>

        {/* Цена */}
        <div className="text-center mb-4">
            <span className="text-xl font-bold text-blue-600">{price} ₽/шт.</span>
        </div>

        {/* Управление и корзина */}
        <div className="flex items-stretch gap-1 mt-auto">
            <div className="flex items-center border border-gray-200">
                <button className="px-2 text-gray-400 hover:text-blue-500"><RemoveIcon sx={{ fontSize: 18 }} /></button>
                <input type="text" defaultValue="1" className="w-8 text-center text-sm font-medium outline-none" />
                <button className="px-2 text-gray-400 hover:text-blue-500"><AddIcon sx={{ fontSize: 18 }} /></button>
            </div>
            <Button
                variant="contained"
                disableElevation
                sx={{
                    minWidth: 'auto',
                    flex: 1,
                    borderRadius: 0,
                    bgcolor: '#1976d2',
                    '&:hover': { bgcolor: '#1565c0' }
                }}
            >
                <ShoppingCartIcon sx={{ fontSize: 20 }} />
            </Button>
        </div>
    </div>
);

const SectionHeader = ({ title }) => (
    <div className="flex items-center justify-between mb-6 border-t border-gray-100 pt-8">
        <h2 className="text-2xl font-bold text-gray-800">{title}</h2>
        <Button
            variant="contained"
            size="small"
            sx={{ borderRadius: 0, bgcolor: '#1976d2', px: 3, fontSize: '12px' }}
        >
            СМОТРЕТЬ ВСЕ
        </Button>
    </div>
);

const CustomSwiper = ({ children, nextId, prevId }) => (
    <div className="relative group/nav">
        <Swiper
            modules={[Navigation]}
            spaceBetween={16}
            slidesPerView={4}
            navigation={{
                // Исправление: Добавляем точку перед ID, чтобы это стало CSS селектором класса
                nextEl: `.${nextId}`,
                prevEl: `.${prevId}`,
            }}
            breakpoints={{
                320: { slidesPerView: 1 },
                640: { slidesPerView: 2 },
                1024: { slidesPerView: 4 },
            }}
        >
            {children}
        </Swiper>
        {/* Кнопки навигации по бокам */}
        <button className={`${prevId} absolute left-[-20px] top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white border border-gray-200 rounded-sm flex items-center justify-center shadow-sm hover:bg-gray-50 disabled:opacity-30 transition-opacity`}>
            <ArrowBackIosNewIcon sx={{ fontSize: 16, color: '#999' }} />
        </button>
        <button className={`${nextId} absolute right-[-20px] top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white border border-gray-200 rounded-sm flex items-center justify-center shadow-sm hover:bg-gray-50 disabled:opacity-30 transition-opacity`}>
            <ArrowForwardIosIcon sx={{ fontSize: 16, color: '#999' }} />
        </button>
    </div>
);

export default function Home() {
    const { t, i18n } = useTranslation();

    function TranslateClick(language) {
        i18n.changeLanguage(language);
        localStorage.setItem("i18nextLng", language);
        setLang(language);
    }
    return (
        <div className="bg-white min-h-screen">

            {/* ГЛАВНЫЙ БАННЕР */}
            <div className="w-full bg-[#1e1e1e] md:h-[600px] h-[700px] overflow-hidden relative mb-12">
                <div className="max-w-7xl mx-auto px-6 py-16 flex flex-col lg:pt-40 md:pt-30 md:flex-row items-center justify-between gap-10">
                    <div className="text-white z-10 max-w-lg">
                        <h1 className="text-4xl md:text-5xl font-bold mb-4 uppercase tracking-tight">{t("text9")}</h1>
                        <p className="text-xl md:text-2xl font-light text-gray-300 mb-8">{t("text10")}</p>
                        <div className="flex items-baseline gap-3 mb-10">
                            <span className="text-xl">{t("text11")}</span>
                            <span className="text-6xl font-black">850 ₽</span>
                            <span className="text-2xl text-gray-400">{t("text12")}</span>
                        </div>
                        <Button
                            variant="contained"
                            sx={{ borderRadius: 0, px: 6, py: 1.5, bgcolor: '#1976d2', fontSize: '16px', fontWeight: 'bold' }}
                        >
                            {t("text28")}
                        </Button>
                    </div>
                    <div className="relative">
                        <img
                            src={i2}
                            alt="Sever product"
                            className="w-[450px] object-contain drop-shadow-2xl"
                        />
                    </div>
                </div>
                <div className="absolute inset-0 opacity-10 pointer-events-none grayscale">
                    <img src={i1} className="w-full h-full object-cover" alt="" />
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 pb-20">

                {/* РЯД 1: ТЕПЛОИЗОЛЯЦИЯ */}
                <section className="mb-16">
                    <SectionHeader title="Теплоизоляция" />
                    <CustomSwiper nextId="n1" prevId="p1">
                        <SwiperSlide><ProductCard title={t("text15")} price="2 491" img={i3} /></SwiperSlide>
                        <SwiperSlide><ProductCard title={t("text15")} price="3 200" img={i4} /></SwiperSlide>
                        <SwiperSlide><ProductCard title={t("text15")} price="1 345" img={i5} /></SwiperSlide>
                        <SwiperSlide><ProductCard title={t("text15")} price="2 600" img={i6} /></SwiperSlide>
                        <SwiperSlide><ProductCard title={t("text15")} price="1 990" img={i3} /></SwiperSlide>
                    </CustomSwiper>
                </section>

                {/* РЯД 2: СТРОИТЕЛЬНЫЕ БЛОКИ */}
                <section className="mb-16">
                    <SectionHeader title="Строительные блоки" />
                    <CustomSwiper nextId="n2" prevId="p2">
                        <SwiperSlide><ProductCard title={t("text15")} price="3 200" img={i7} /></SwiperSlide>
                        <SwiperSlide><ProductCard title={t("text15")} price="1 345" img={i8} /></SwiperSlide>
                        <SwiperSlide><ProductCard title={t("text15")} price="2 491" img={i9} /></SwiperSlide>
                        <SwiperSlide><ProductCard title={t("text15")} price="2 600" img={i10} /></SwiperSlide>
                        <SwiperSlide><ProductCard title={t("text15")} price="2 600" img={i7} /></SwiperSlide>
                    </CustomSwiper>
                </section>

                {/* РЯД 3: ЛИСТОВЫЕ МАТЕРИАЛЫ */}
                <section className="mb-16">
                    <SectionHeader title="Листовые материалы" />
                    <CustomSwiper nextId="n3" prevId="p3">
                        <SwiperSlide><ProductCard title={t("text15")} price="3 200" img={i11} /></SwiperSlide>
                        <SwiperSlide><ProductCard title={t("text15")} price="1 345" img={i12} /></SwiperSlide>
                        <SwiperSlide><ProductCard title={t("text15")} price="2 600" img={i13} /></SwiperSlide>
                        <SwiperSlide><ProductCard title={t("text15")} price="2 491" img={i14} /></SwiperSlide>
                        <SwiperSlide><ProductCard title={t("text15")} price="2 491" img={i11} /></SwiperSlide>
                    </CustomSwiper>
                </section>

                {/* РЯД 4: КРОВЛЯ И ВОДОСТОК */}
                <section className="mb-16">
                    <SectionHeader title="Кровля и водосток" />
                    <CustomSwiper nextId="n4" prevId="p4">
                        <SwiperSlide><ProductCard title={t("text15")} price="2 491" img={i15} /></SwiperSlide>
                        <SwiperSlide><ProductCard title={t("text15")} price="3 200" img={i16} /></SwiperSlide>
                        <SwiperSlide><ProductCard title={t("text15")} price="1 345" img={i17} /></SwiperSlide>
                        <SwiperSlide><ProductCard title={t("text15")} price="2 600" img={i18} /></SwiperSlide>
                        <SwiperSlide><ProductCard title={t("text15")} price="2 600" img={i15} /></SwiperSlide>
                    </CustomSwiper>
                </section>

                {/* КНОПКА ПОКАЗАТЬ ЕЩЕ */}
                <div className="flex justify-center mt-10">
                    <Button
                        variant="contained"
                        sx={{ borderRadius: 0, px: 10, py: 2, bgcolor: '#1976d2', fontWeight: 'bold' }}
                    >
                        {t("text17")}
                    </Button>
                </div>
            </div>
        </div>
    );
}