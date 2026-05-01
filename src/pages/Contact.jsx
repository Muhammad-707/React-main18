import React, { useState } from 'react';
import Button from '@mui/material/Button';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';

import i1 from "../assets/0b3d8cb55d0a04b48fdb63f6e48021bf-1000x1000 1 (24).png"
import i2 from "../assets/0b3d8cb55d0a04b48fdb63f6e48021bf-1000x1000 1 (25).png"
import i3 from "../assets/0b3d8cb55d0a04b48fdb63f6e48021bf-1000x1000 1 (26).png"
import i4 from "../assets/0b3d8cb55d0a04b48fdb63f6e48021bf-1000x1000 1 (27).png"
import i5 from "../assets/0b3d8cb55d0a04b48fdb63f6e48021bf-1000x1000 1 (28).png"
import i6 from "../assets/0b3d8cb55d0a04b48fdb63f6e48021bf-1000x1000 1 (29).png"
import i7 from "../assets/0b3d8cb55d0a04b48fdb63f6e48021bf-1000x1000 1 (30).png"
import i8 from "../assets/0b3d8cb55d0a04b48fdb63f6e48021bf-1000x1000 1 (31).png"
import { useTranslation } from 'react-i18next';

export default function Content() {
    const [thickness, setThickness] = useState(100);
    const [quantity, setQuantity] = useState(10);
    const [count, setCount] = useState(1);
    const [activeTab, setActiveTab] = useState('desc');
    const { t, i18n } = useTranslation();

    function TranslateClick(language) {
        i18n.changeLanguage(language);
        localStorage.setItem("i18nextLng", language);
        setLang(language);
    }
    return (
        <div className="max-w-7xl mx-auto px-6 py-8 font-sans bg-white">
            {/* Хлебные крошки */}
            <nav className="text-xs text-gray-400 mb-6 flex gap-2">
                <a href="#" className="hover:text-blue-500 transition-colors">{t("text29")}</a> •
                <a href="#" className="hover:text-blue-500 transition-colors">{t("text30")}</a> •
                <a href="#" className="hover:text-blue-500 transition-colors">{t("text31")}</a> •
                <span className="text-gray-500">{t("text32")}</span>
            </nav>

            <h1 className="text-3xl font-bold text-gray-800 mb-10">
                {t("text32")}            </h1>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                {/* ГАЛЕРЕЯ */}
                <div className="lg:col-span-6 flex gap-4">
                    <div className="flex flex-col items-center gap-2">
                        <button className="text-gray-400 hover:text-blue-500"><KeyboardArrowUpIcon /></button>
                        <div className="flex flex-col gap-2">
                            <div className="w-16 h-16 border p-1 cursor-pointer border-gray-200"><img src={i1} alt="" className="w-full h-full object-contain" /></div>
                            <div className="w-16 h-16 border p-1 cursor-pointer border-blue-500 shadow-sm"><img src={i2} alt="" className="w-full h-full object-contain" /></div>
                            <div className="w-16 h-16 border p-1 cursor-pointer border-gray-200"><img src={i3} alt="" className="w-full h-full object-contain" /></div>
                            <div className="w-16 h-16 border p-1 cursor-pointer border-gray-200"><img src={i4} alt="" className="w-full h-full object-contain" /></div>
                        </div>
                        <button className="text-gray-400 hover:text-blue-500"><KeyboardArrowDownIcon /></button>
                    </div>

                    <div className="flex-1 bg-gray-50 border border-gray-100 flex items-center justify-center p-8 h-[450px]">
                        <img src={i5} alt="Main" className="max-w-full max-h-full object-contain drop-shadow-xl" />
                    </div>
                </div>

                {/* КОНФИГУРАТОР */}
                <div className="lg:col-span-6 flex flex-col md:flex-row gap-12">
                    <div className="flex-1">
                        <p className="text-gray-500 text-sm mb-4">{t("text33")}</p>
                        <div className="text-4xl font-black text-blue-600 mb-8">1 232 ₽</div>
                        <div className="flex flex-col items-stretch gap-2 mb-4">
                            <div className="flex items-center border border-gray-200 h-12">
                                <button onClick={() => setCount(Math.max(1, count - 1))} className="px-3 w-17 border-r h-full hover:bg-gray-50 text-gray-400"><RemoveIcon sx={{ fontSize: 18 }} /></button>
                                <input type="text" value={count} readOnly className="w-30 text-center text-sm font-bold outline-none" />
                                <button onClick={() => setCount(count + 1)} className="px-3 border-l w-17 h-full hover:bg-gray-50 text-gray-400"><AddIcon sx={{ fontSize: 18 }} /></button>
                            </div>
                            <Button variant="contained" disableElevation sx={{ bgcolor: '#1976d2', borderRadius: 0, px: 4, fontWeight: 'bold' }}>{t("text57")}</Button>
                        </div>
                    </div>

                    <div className="flex-1 flex flex-col gap-8">
                        <div>
                            <p className="text-gray-500 text-xs mb-3">{t("text34")}</p>
                            <div className="grid grid-cols-4 gap-2">
                                <button onClick={() => setThickness(50)} className={`py-2 text-xs border ${thickness === 50 ? 'border-blue-500 text-blue-600 font-bold' : 'border-gray-200'}`}>50</button>
                                <button onClick={() => setThickness(100)} className={`py-2 text-xs border ${thickness === 100 ? 'border-blue-500 text-blue-600 font-bold' : 'border-gray-200'}`}>100</button>
                                <button onClick={() => setThickness(150)} className={`py-2 text-xs border ${thickness === 150 ? 'border-blue-500 text-blue-600 font-bold' : 'border-gray-200'}`}>150</button>
                                <button onClick={() => setThickness(200)} className={`py-2 text-xs border ${thickness === 200 ? 'border-blue-500 text-blue-600 font-bold' : 'border-gray-200'}`}>200</button>
                            </div>
                        </div>
                        <div>
                            <p className="text-gray-500 text-xs mb-3">{t("text35")}</p>
                            <div className="grid grid-cols-4 gap-2">
                                <button onClick={() => setQuantity(10)} className={`py-2 text-xs border ${quantity === 10 ? 'border-blue-500 text-blue-600 font-bold' : 'border-gray-200'}`}>10</button>
                                <button onClick={() => setQuantity(20)} className={`py-2 text-xs border ${quantity === 20 ? 'border-blue-500 text-blue-600 font-bold' : 'border-gray-200'}`}>20</button>
                                <button onClick={() => setQuantity(30)} className={`py-2 text-xs border ${quantity === 30 ? 'border-blue-500 text-blue-600 font-bold' : 'border-gray-200'}`}>30</button>
                                <button onClick={() => setQuantity(40)} className={`py-2 text-xs border ${quantity === 40 ? 'border-blue-500 text-blue-600 font-bold' : 'border-gray-200'}`}>40</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* ТАБЫ */}
            <div className="mt-20 border-b border-gray-200 flex gap-10 text-sm font-medium">
                <button onClick={() => setActiveTab('desc')} className={`pb-4 transition-all ${activeTab === 'desc' ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-400'}`}>{t("text36")}</button>
                <button onClick={() => setActiveTab('char')} className={`pb-4 transition-all ${activeTab === 'char' ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-400'}`}>{t("text37")}</button>
                <button onClick={() => setActiveTab('buy')} className={`pb-4 transition-all ${activeTab === 'buy' ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-400'}`}>С {t("text38")}</button>
                <button onClick={() => setActiveTab('similar')} className={`pb-4 transition-all ${activeTab === 'similar' ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-400'}`}>{t("text39")}</button>
            </div>

            {/* ОПИСАНИЕ И ХАРАКТЕРИСТИКИ */}
            <div className="py-10">
                {activeTab === 'desc' && (
                    <div className="max-w-6xl text-sm text-gray-600">
                        <h3 className="text-2xl font-bold mb-6 text-black">{t("text40")}</h3>
                        <p className="leading-relaxed mb-6">{t("text41")}</p>
                        <h4 className="font-bold mb-4 text-black text-base">{t("text42")}</h4>
                        <ul className="list-disc pl-5 space-y-2 mb-10">
                            <li>{t("text43")}</li>
                            <li>{t("text44")}</li>
                            <li>{t("text45")}</li>
                            <li>{t("text46")}</li>
                            <li>{t("text47")}</li>
                            <li>{t("text48")}</li>
                        </ul>
                        <h4 className="font-bold mb-4 text-black text-base">{t("text49")}</h4>
                        <ol className="list-decimal pl-5 space-y-4">
                            <li>{t("text50")}</li>
                            <li>{t("text51")}</li>
                            <li>{t("text52")}</li>
                            <li>{t("text53")}</li>
                            <li>{t("text54")}</li>
                        </ol>
                    </div>
                )}
            </div>

            {/* С ЭТИМ ТОВАРОМ ПОКУПАЮТ (image_7d07f0.png) */}
            <section className="mt-16 relative">
                <h2 className="text-3xl font-bold text-center mb-12">{t("text55")}</h2>
                <button className="absolute left-0 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center border border-gray-200 rounded-sm text-gray-400 hover:text-blue-500 hover:border-blue-500"><ChevronLeftIcon /></button>
                <button className="absolute right-0 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center border border-gray-200 rounded-sm text-gray-400 hover:text-blue-500 hover:border-blue-500"><ChevronRightIcon /></button>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-12">
                    {/* Карта 1 */}
                    <div className="border border-gray-100 p-4 hover:shadow-lg transition-shadow bg-white flex flex-col">
                        <div className="h-40 mb-4 flex justify-center"><img src={i1} className="h-full object-contain" alt="" /></div>
                        <p className="text-[10px] text-gray-400 leading-tight mb-2 uppercase text-center">Пеноплэкс Комфорт 1185х585х20мм 20 плит, 13.86м2, 0.278м3</p>
                        <div className="text-blue-600 font-bold text-lg mb-4 text-center">2 491 ₽/шт.</div>
                        <div className="flex items-center justify-between gap-1 mt-auto">
                            <div className="flex items-center border border-gray-200 h-8">
                                <button className="px-1 text-gray-400 border-r"><RemoveIcon sx={{ fontSize: 14 }} /></button>
                                <input type="text" value="1" readOnly className="w-8 text-center text-xs font-bold outline-none" />
                                <button className="px-1 text-gray-400 border-l"><AddIcon sx={{ fontSize: 14 }} /></button>
                            </div>
                            <button className="bg-blue-600 text-white p-1 rounded-sm"><ShoppingCartIcon sx={{ fontSize: 20 }} /></button>
                        </div>
                    </div>
                    {/* Карта 2 */}
                    <div className="border border-gray-100 p-4 hover:shadow-lg transition-shadow bg-white flex flex-col">
                        <div className="h-40 mb-4 flex justify-center"><img src={i2} className="h-full object-contain" alt="" /></div>
                        <p className="text-[10px] text-gray-400 leading-tight mb-2 uppercase text-center">Пеноплэкс Комфорт 1185х585х20мм 20 плит, 13.86м2, 0.278м3</p>
                        <div className="text-blue-600 font-bold text-lg mb-4 text-center">3 200 ₽/шт.</div>
                        <div className="flex items-center justify-between gap-1 mt-auto">
                            <div className="flex items-center border border-gray-200 h-8">
                                <button className="px-1 text-gray-400 border-r"><RemoveIcon sx={{ fontSize: 14 }} /></button>
                                <input type="text" value="1" readOnly className="w-8 text-center text-xs font-bold outline-none" />
                                <button className="px-1 text-gray-400 border-l"><AddIcon sx={{ fontSize: 14 }} /></button>
                            </div>
                            <button className="bg-blue-600 text-white p-1 rounded-sm"><ShoppingCartIcon sx={{ fontSize: 20 }} /></button>
                        </div>
                    </div>
                    {/* Карта 3 */}
                    <div className="border border-gray-100 p-4 hover:shadow-lg transition-shadow bg-white flex flex-col">
                        <div className="h-40 mb-4 flex justify-center"><img src={i3} className="h-full object-contain" alt="" /></div>
                        <p className="text-[10px] text-gray-400 leading-tight mb-2 uppercase text-center">Пеноплэкс Комфорт 1185х585х20мм 20 плит, 13.86м2, 0.278м3</p>
                        <div className="text-blue-600 font-bold text-lg mb-4 text-center">1 345 ₽/шт.</div>
                        <div className="flex items-center justify-between gap-1 mt-auto">
                            <div className="flex items-center border border-gray-200 h-8">
                                <button className="px-1 text-gray-400 border-r"><RemoveIcon sx={{ fontSize: 14 }} /></button>
                                <input type="text" value="1" readOnly className="w-8 text-center text-xs font-bold outline-none" />
                                <button className="px-1 text-gray-400 border-l"><AddIcon sx={{ fontSize: 14 }} /></button>
                            </div>
                            <button className="bg-blue-600 text-white p-1 rounded-sm"><ShoppingCartIcon sx={{ fontSize: 20 }} /></button>
                        </div>
                    </div>
                    {/* Карта 4 */}
                    <div className="border border-gray-100 p-4 hover:shadow-lg transition-shadow bg-white flex flex-col">
                        <div className="h-40 mb-4 flex justify-center"><img src={i4} className="h-full object-contain" alt="" /></div>
                        <p className="text-[10px] text-gray-400 leading-tight mb-2 uppercase text-center">Пеноплэкс Комфорт 1185х585х20мм 20 плит, 13.86м2, 0.278м3</p>
                        <div className="text-blue-600 font-bold text-lg mb-4 text-center">2 600 ₽/шт.</div>
                        <div className="flex items-center justify-between gap-1 mt-auto">
                            <div className="flex items-center border border-gray-200 h-8">
                                <button className="px-1 text-gray-400 border-r"><RemoveIcon sx={{ fontSize: 14 }} /></button>
                                <input type="text" value="1" readOnly className="w-8 text-center text-xs font-bold outline-none" />
                                <button className="px-1 text-gray-400 border-l"><AddIcon sx={{ fontSize: 14 }} /></button>
                            </div>
                            <button className="bg-blue-600 text-white p-1 rounded-sm"><ShoppingCartIcon sx={{ fontSize: 20 }} /></button>
                        </div>
                    </div>
                </div>
            </section>

            {/* ПОХОЖИЕ ТОВАРЫ (image_7d07f0.png) */}
            <section className="mt-24 mb-20 relative">
                <h2 className="text-3xl font-bold text-center mb-12">{t("text56")}</h2>
                <button className="absolute left-0 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center border border-gray-200 rounded-sm text-gray-400 hover:text-blue-500 hover:border-blue-500"><ChevronLeftIcon /></button>
                <button className="absolute right-0 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center border border-gray-200 rounded-sm text-gray-400 hover:text-blue-500 hover:border-blue-500"><ChevronRightIcon /></button>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-12">
                    {/* Карта 1 (Аналог) */}
                    <div className="border border-gray-100 p-4 hover:shadow-lg transition-shadow bg-white flex flex-col">
                        <div className="h-40 mb-4 flex justify-center"><img src={i5} className="h-full object-contain" alt="" /></div>
                        <p className="text-[10px] text-gray-400 leading-tight mb-2 uppercase text-center">{t("text15")}</p>
                        <div className="text-blue-600 font-bold text-lg mb-4 text-center">3 200 ₽/шт.</div>
                        <div className="flex items-center justify-between gap-1 mt-auto">
                            <div className="flex items-center border border-gray-200 h-8">
                                <button className="px-1 text-gray-400 border-r"><RemoveIcon sx={{ fontSize: 14 }} /></button>
                                <input type="text" value="1" readOnly className="w-8 text-center text-xs font-bold outline-none" />
                                <button className="px-1 text-gray-400 border-l"><AddIcon sx={{ fontSize: 14 }} /></button>
                            </div>
                            <button className="bg-blue-600 text-white p-1 rounded-sm"><ShoppingCartIcon sx={{ fontSize: 20 }} /></button>
                        </div>
                    </div>
                    {/* Карта 2 (Аналог) */}
                    <div className="border border-gray-100 p-4 hover:shadow-lg transition-shadow bg-white flex flex-col">
                        <div className="h-40 mb-4 flex justify-center"><img src={i6} className="h-full object-contain" alt="" /></div>
                        <p className="text-[10px] text-gray-400 leading-tight mb-2 uppercase text-center">{t("text15")}</p>
                        <div className="text-blue-600 font-bold text-lg mb-4 text-center">2 491 ₽/шт.</div>
                        <div className="flex items-center justify-between gap-1 mt-auto">
                            <div className="flex items-center border border-gray-200 h-8">
                                <button className="px-1 text-gray-400 border-r"><RemoveIcon sx={{ fontSize: 14 }} /></button>
                                <input type="text" value="1" readOnly className="w-8 text-center text-xs font-bold outline-none" />
                                <button className="px-1 text-gray-400 border-l"><AddIcon sx={{ fontSize: 14 }} /></button>
                            </div>
                            <button className="bg-blue-600 text-white p-1 rounded-sm"><ShoppingCartIcon sx={{ fontSize: 20 }} /></button>
                        </div>
                    </div>
                    {/* Карта 3 (Аналог) */}
                    <div className="border border-gray-100 p-4 hover:shadow-lg transition-shadow bg-white flex flex-col">
                        <div className="h-40 mb-4 flex justify-center"><img src={i7} className="h-full object-contain" alt="" /></div>
                        <p className="text-[10px] text-gray-400 leading-tight mb-2 uppercase text-center">{t("text15")}</p>
                        <div className="text-blue-600 font-bold text-lg mb-4 text-center">2 600 ₽/шт.</div>
                        <div className="flex items-center justify-between gap-1 mt-auto">
                            <div className="flex items-center border border-gray-200 h-8">
                                <button className="px-1 text-gray-400 border-r"><RemoveIcon sx={{ fontSize: 14 }} /></button>
                                <input type="text" value="1" readOnly className="w-8 text-center text-xs font-bold outline-none" />
                                <button className="px-1 text-gray-400 border-l"><AddIcon sx={{ fontSize: 14 }} /></button>
                            </div>
                            <button className="bg-blue-600 text-white p-1 rounded-sm"><ShoppingCartIcon sx={{ fontSize: 20 }} /></button>
                        </div>
                    </div>
                    {/* Карта 4 (Аналог) */}
                    <div className="border border-gray-100 p-4 hover:shadow-lg transition-shadow bg-white flex flex-col">
                        <div className="h-40 mb-4 flex justify-center"><img src={i8} className="h-full object-contain" alt="" /></div>
                        <p className="text-[10px] text-gray-400 leading-tight mb-2 uppercase text-center">{t("text15")}</p>
                        <div className="text-blue-600 font-bold text-lg mb-4 text-center">1 345 ₽/шт.</div>
                        <div className="flex items-center justify-between gap-1 mt-auto">
                            <div className="flex items-center border border-gray-200 h-8">
                                <button className="px-1 text-gray-400 border-r"><RemoveIcon sx={{ fontSize: 14 }} /></button>
                                <input type="text" value="1" readOnly className="w-8 text-center text-xs font-bold outline-none" />
                                <button className="px-1 text-gray-400 border-l"><AddIcon sx={{ fontSize: 14 }} /></button>
                            </div>
                            <button className="bg-blue-600 text-white p-1 rounded-sm"><ShoppingCartIcon sx={{ fontSize: 20 }} /></button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}