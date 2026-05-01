import axios from "axios";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import {
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  DialogActions,
  IconButton,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import SearchIcon from "@mui/icons-material/Search";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";

import Loader from "../components/Loader/loader";

const API = "https://to-dos-api.softclub.tj/api/to-dos";
const IMG = "https://to-dos-api.softclub.tj/images/";

export default function Category() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [images, setImages] = useState([]);

  async function getData() {
    setLoading(true);
    try {
      const res = await axios.get(API);
      setData(res.data.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getData();
  }, []);

  const openAdd = () => {
    setEditId(null);
    setName("");
    setDescription("");
    setImages([]);
    setOpen(true);
  };

  const openEdit = (item) => {
    setEditId(item.id);
    setName(item.name);
    setDescription(item.description || "");
    setImages([]);
    setOpen(true);
  };

  async function saveData() {
    try {
      if (editId) {
        const formData = new FormData();
        formData.append("Name", name);
        formData.append("Description", description);

        await axios.put(`${API}/${editId}`, formData);
      } else {
        if (!images.length) {
          alert("Добавь хотя бы 1 картинку");
          return;
        }

        const formData = new FormData();
        formData.append("Name", name);
        formData.append("Description", description);

        images.forEach((img) => {
          formData.append("Images", img);
        });

        await axios.post(API, formData);
      }

      setOpen(false);
      getData();
    } catch (err) {
      console.error(err.response?.data || err);
    }
  }

  async function deleteItem(id) {
    if (window.confirm("Удалить этот крутой продукт?")) {
      try {
        await axios.delete(`${API}?id=${id}`);
        getData();
      } catch (err) {
        console.error(err);
      }
    }
  }

  const filtered = data.filter((item) =>
    item.name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#f8fafc] text-[#1e293b] font-sans pb-20">
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200 px-6 py-4 mb-8">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-blue-200">
              P
            </div>
            <h1 className="text-2xl font-black tracking-tight bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              PRO-STORE
            </h1>
          </div>

          <div className="flex items-center gap-4 flex-1 max-w-2xl mx-10">
            <div className="relative w-full">
              <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                className="w-full bg-slate-100 border-none rounded-xl py-2.5 pl-11 pr-4 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                placeholder="Поиск товаров..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          <Button
            variant="contained"
            disableElevation
            onClick={openAdd}
            startIcon={<AddIcon />}
            sx={{ borderRadius: "12px", textTransform: "none", py: 1.2, px: 3, fontWeight: 600 }}
          >
            Добавить
          </Button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6">
        {loading ? (
          <div className="flex justify-center py-40">
            <Loader />
          </div>
        ) : (
          <motion.div
            layout
            className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            <AnimatePresence>
              {filtered.map((el) => (
                <motion.div
                  key={el.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  whileHover={{ y: -5 }}
                  className="group bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-2xl hover:shadow-blue-100 transition-all duration-300"
                >
                  <div className="relative h-60 overflow-hidden bg-slate-200">
                    <img
                      src={el.images?.[0]?.imageName ? IMG + el.images[0].imageName : "https://via.placeholder.com/400x300?text=No+Image"}
                      className="w-full h-full object-cover group-hover:scale-110 duration-700"
                      alt={el.name}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                      <span className="text-white text-xs font-medium">ID: {el.id}</span>
                    </div>
                  </div>

                  <div className="p-5">
                    <h2 className="text-lg font-bold text-slate-800 mb-1 truncate">
                      {el.name}
                    </h2>
                    <p className="text-slate-500 text-sm mb-6 line-clamp-2 min-h-[40px]">
                      {el.description || "Нет описания для этого товара"}
                    </p>

                    <div className="flex gap-2 border-t border-slate-50 pt-4">
                      <Button
                        fullWidth
                        size="small"
                        variant="outlined"
                        startIcon={<EditIcon />}
                        onClick={() => openEdit(el)}
                        sx={{ borderRadius: '8px', color: '#64748b', borderColor: '#e2e8f0' }}
                      >
                        Изменить
                      </Button>
                      <IconButton
                        color="error"
                        onClick={() => deleteItem(el.id)}
                        sx={{ bgcolor: '#fff1f2', borderRadius: '8px' }}
                      >
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </main>

      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        fullWidth
        maxWidth="sm"
        PaperProps={{ sx: { borderRadius: '24px', p: 1 } }}
      >
        <DialogTitle sx={{ fontWeight: 800, fontSize: '1.5rem' }}>
          {editId ? "✍️ Редактирование" : "🚀 Новый продукт"}
        </DialogTitle>

        <DialogContent className="space-y-6">
          <div className="pt-2 flex flex-col gap-5">
            <TextField
              fullWidth
              variant="filled"
              label="Название продукта"
              value={name}
              onChange={(e) => setName(e.target.value)}
              InputProps={{ disableUnderline: true, sx: { borderRadius: '12px' } }}
            />

            <TextField
              fullWidth
              multiline
              rows={3}
              variant="filled"
              label="Описание"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              InputProps={{ disableUnderline: true, sx: { borderRadius: '12px' } }}
            />

            <div className="group relative border-2 border-dashed border-slate-300 rounded-2xl p-8 text-center hover:border-blue-500 hover:bg-blue-50 transition-all cursor-pointer">
              <input
                type="file"
                multiple
                onChange={(e) => setImages([...images, ...Array.from(e.target.files)])}
                className="absolute inset-0 opacity-0 cursor-pointer"
              />
              <CloudUploadIcon className="text-slate-400 group-hover:text-blue-500 mb-2" fontSize="large" />
              <p className="text-slate-600 font-medium">Нажмите или перетащите фото</p>
              <p className="text-slate-400 text-xs">PNG, JPG до 5MB</p>
            </div>

            {images.length > 0 && (
              <div className="flex gap-3 flex-wrap">
                {images.map((img, i) => (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    key={i}
                    className="relative w-20 h-20 group"
                  >
                    <img
                      src={URL.createObjectURL(img)}
                      className="w-full h-full object-cover rounded-xl shadow-md"
                    />
                    <button
                      onClick={() => setImages(images.filter((_, idx) => idx !== i))}
                      className="absolute -top-2 -right-2 bg-red-500 text-white w-6 h-6 rounded-full text-xs flex items-center justify-center shadow-lg"
                    >
                      ×
                    </button>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </DialogContent>

        <DialogActions sx={{ p: 3 }}>
          <Button onClick={() => setOpen(false)} sx={{ color: '#64748b', fontWeight: 600 }}>
            Отмена
          </Button>
          <Button
            variant="contained"
            disableElevation
            onClick={saveData}
            sx={{ borderRadius: '12px', px: 4, py: 1, fontWeight: 700 }}
          >
            Сохранить
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}