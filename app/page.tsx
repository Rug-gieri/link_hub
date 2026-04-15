"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { v4 as uuidv4 } from "uuid";
import {
  FaTrello,
  FaGithub,
  FaYoutube,
  FaCalendarAlt,
  FaPencilAlt,
  FaPlus,
  FaTrash,
  FaTimes,
  FaUserCircle
} from "react-icons/fa";
import { SiGmail, SiCanva, SiGoogleslides, SiGoogledrive } from "react-icons/si";
import { Save } from "lucide-react";

type IconType = "calendar" | "trello" | "gmail" | "github" | "youtube" | "canva" | "slides" | "drive" | "text_a" | "text_d";

interface LinkItem {
  id: string;
  name: string;
  url: string;
  icon: IconType;
}

interface Category {
  id: string;
  title: string;
  links: LinkItem[];
}

const defaultCategories: Category[] = [
  {
    id: "cat-1",
    title: "Links recorrentes",
    links: [
      { id: "l-1", name: "Calendar", url: "https://calendar.google.com", icon: "calendar" },
      { id: "l-2", name: "Trello", url: "https://trello.com", icon: "trello" },
      { id: "l-3", name: "Gmail", url: "https://mail.google.com", icon: "gmail" },
      { id: "l-4", name: "GitHub", url: "https://github.com", icon: "github" },
    ],
  },
  {
    id: "cat-2",
    title: "Content",
    links: [
      { id: "l-5", name: "App A", url: "https://akitaonrails.com", icon: "text_a" },
      { id: "l-6", name: "YouTube", url: "https://youtube.com", icon: "youtube" },
      { id: "l-7", name: "App D", url: "https://web.dio.me/", icon: "text_d" },
    ],
  },
  {
    id: "cat-3",
    title: "Tools",
    links: [
      { id: "l-8", name: "Canva", url: "https://canva.com", icon: "canva" },
      { id: "l-9", name: "Slides", url: "https://docs.google.com/presentation", icon: "slides" },
      { id: "l-10", name: "Drive", url: "https://drive.google.com", icon: "drive" },
    ],
  },
];

const availableIcons = ["calendar", "trello", "gmail", "github", "youtube", "canva", "slides", "drive", "text_a", "text_d"];

const renderIcon = (iconName: string) => {
  switch (iconName) {
    case "calendar": return <div className="w-12 h-12 bg-white flex items-center justify-center rounded-lg shadow-sm border"><FaCalendarAlt className="text-blue-500 text-2xl" /></div>;
    case "trello": return <div className="w-12 h-12 bg-[#0079BF] flex items-center justify-center rounded-lg shadow-sm text-white"><FaTrello className="text-2xl" /></div>;
    case "gmail": return <div className="w-12 h-12 bg-white flex items-center justify-center rounded-lg shadow-sm border"><SiGmail className="text-[#EA4335] text-2xl" /></div>;
    case "github": return <div className="w-12 h-12 bg-[#24292e] flex items-center justify-center rounded-lg shadow-sm text-white"><FaGithub className="text-3xl" /></div>;
    case "youtube": return <div className="w-14 h-10 bg-[#FF0000] flex items-center justify-center rounded-2xl shadow-sm text-white"><FaYoutube className="text-2xl" /></div>;
    case "canva": return <div className="w-12 h-12 bg-gradient-to-tr from-[#00C4CC] to-[#7D2AE8] flex items-center justify-center rounded-full shadow-sm text-white font-bold italic text-sm">Canva</div>;
    case "slides": return <div className="w-10 h-12 bg-[#F4B400] flex items-center justify-center rounded-sm shadow-sm text-white"><SiGoogleslides className="text-xl" /></div>;
    case "drive": return <div className="w-12 h-12 bg-white flex items-center justify-center rounded-lg shadow-sm border"><SiGoogledrive className="text-[#1FA463] text-2xl" /></div>;
    case "text_a": return <div className="w-12 h-12 bg-black flex items-center justify-center rounded-full shadow-sm text-white font-bold text-2xl">A</div>;
    case "text_d": return <div className="w-12 h-12 bg-[#1C2033] flex items-center justify-center rounded-2xl shadow-sm"><div className="w-6 h-6 bg-gradient-to-br from-blue-400 to-[#E84393] rounded-full"></div></div>;
    default: return <div className="w-12 h-12 bg-gray-200 flex items-center justify-center rounded-lg text-gray-500 font-bold">?</div>;
  }
};

export default function Home() {
  const [categories, setCategories] = useState<Category[]>(defaultCategories);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editingLink, setEditingLink] = useState<{ catId: string, link: LinkItem } | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem("zeldaLinks");
    if (saved) {
      try {
        setCategories(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse links from localStorage");
      }
    }
  }, []);

  const saveToStorage = (cats: Category[]) => {
    setCategories(cats);
    localStorage.setItem("zeldaLinks", JSON.stringify(cats));
  };

  const handleDeleteLink = (catId: string, linkId: string) => {
    const newCats = categories.map(cat => {
      if (cat.id === catId) {
        return { ...cat, links: cat.links.filter(l => l.id !== linkId) };
      }
      return cat;
    });
    saveToStorage(newCats);
  };

  const handleSaveLink = () => {
    if (!editingLink) return;

    const newCats = categories.map(cat => {
      if (cat.id === editingLink.catId) {
        const exists = cat.links.find(l => l.id === editingLink.link.id);
        if (exists) {
          return { ...cat, links: cat.links.map(l => l.id === editingLink.link.id ? editingLink.link : l) };
        } else {
          return { ...cat, links: [...cat.links, editingLink.link] };
        }
      }
      return cat;
    });
    saveToStorage(newCats);
    setEditingLink(null);
  };

  return (
    <div className="min-h-screen bg-white text-black font-sans relative pb-20">
      {/* Header Profile Icon */}
      <div className="absolute top-4 right-4 text-gray-300 hover:text-gray-400 cursor-pointer">
        <FaUserCircle className="text-3xl" />
      </div>

      <main className="max-w-2xl mx-auto pt-16 px-4 flex flex-col items-center">
        {/* Top Header Label */}
        <div className="border border-black rounded-full px-20 py-2 mb-12 w-full max-w-[400px] text-center relative group">
          <span className="text-lg">Link Hub</span>
          <button
            onClick={() => setIsEditMode(!isEditMode)}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full hover:bg-gray-100 transition-colors"
          >
            {isEditMode ? <Save className="w-4 h-4 text-green-600" /> : <FaPencilAlt className="w-3 h-3 text-gray-400 group-hover:text-gray-600" />}
          </button>
        </div>

        {/* Categories */}
        <div className="w-full space-y-10 flex flex-col items-center">
          {categories.map((cat) => (
            <div key={cat.id} className="w-full flex flex-col items-center">
              <h2 className="text-2xl font-medium mb-4">{cat.title}</h2>
              <div className="bg-[#EAEAEA] rounded-[32px] p-6 flex flex-wrap justify-center gap-6 min-w-[300px] min-h-[96px] max-w-full">
                {cat.links.map((link) => (
                  <div key={link.id} className="relative group">
                    <a href={isEditMode ? "#" : link.url} target={isEditMode ? undefined : "_blank"} rel="noreferrer" className={`flex items-center justify-center transition-transform ${!isEditMode && 'hover:scale-105'}`}>
                      {renderIcon(link.icon)}
                    </a>
                    {isEditMode && (
                      <div className="absolute -top-3 -right-3 flex gap-1">
                        <button onClick={() => setEditingLink({ catId: cat.id, link: { ...link } })} className="bg-blue-500 text-white rounded-full p-1.5 shadow-md hover:bg-blue-600 z-10">
                          <FaPencilAlt className="text-[10px]" />
                        </button>
                        <button onClick={() => handleDeleteLink(cat.id, link.id)} className="bg-red-500 text-white rounded-full p-1.5 shadow-md hover:bg-red-600 z-10">
                          <FaTimes className="text-[10px]" />
                        </button>
                      </div>
                    )}
                  </div>
                ))}

                {isEditMode && (
                  <button
                    onClick={() => setEditingLink({ catId: cat.id, link: { id: uuidv4(), name: "", url: "https://", icon: "github" } })}
                    className="w-12 h-12 rounded-lg border-2 border-dashed border-gray-400 text-gray-400 flex items-center justify-center hover:bg-black/5 transition-colors"
                  >
                    <FaPlus />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Footer Branding */}
      <div className="absolute bottom-8 left-8 flex flex-col items-start gap-1">
        <span className="text-xs text-black font-semibold">Tool Develop By:</span>
        <div className="flex items-center gap-1 font-bold text-lg">
          <Image src="/rethinked.png" alt="Rethinked" width={200} height={200} />
        </div>
      </div>

      {/* Edit Modal */}
      {editingLink && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-sm">
            <h3 className="text-xl font-bold mb-4">{categories.some(c => c.links.find(l => l.id === editingLink.link.id)) ? "Edit Link" : "Add Link"}</h3>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Name</label>
                <input
                  type="text"
                  value={editingLink.link.name}
                  onChange={e => setEditingLink({ ...editingLink, link: { ...editingLink.link, name: e.target.value } })}
                  className="w-full border rounded-lg px-3 py-2 text-black"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">URL</label>
                <input
                  type="text"
                  value={editingLink.link.url}
                  onChange={e => setEditingLink({ ...editingLink, link: { ...editingLink.link, url: e.target.value } })}
                  className="w-full border rounded-lg px-3 py-2 text-black"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Icon</label>
                <div className="flex flex-wrap gap-3 p-2 bg-gray-50 rounded-xl max-h-40 overflow-y-auto">
                  {availableIcons.map(icon => (
                    <div
                      key={icon}
                      onClick={() => setEditingLink({ ...editingLink, link: { ...editingLink.link, icon: icon as IconType } })}
                      className={`cursor-pointer rounded-xl transition-all flex items-center justify-center w-14 h-14 ${editingLink.link.icon === icon ? 'ring-2 ring-blue-500 bg-white shadow-sm' : 'hover:bg-gray-200'}`}
                    >
                      <div className="scale-75 origin-center pointer-events-none flex items-center justify-center">{renderIcon(icon)}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setEditingLink(null)}
                className="px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-100"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveLink}
                className="px-4 py-2 rounded-lg bg-black text-white hover:bg-gray-800"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
