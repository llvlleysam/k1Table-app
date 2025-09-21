import { create } from "zustand";

type K1Info = {
  title: string;
  persianTitle: string;
  value: string;
  color: string;
  nextStep: string;
  prevStep: string;
  order: number;
  textInput: boolean;
  Options: { titleOpt: string; valueOpt: string; idOpt: string }[] | null;
  subOptions: { titleSubOpt: string; valueSubOpt: string; idSubOpt: string; idOpt: string }[] | null;
};
export type K1TableModel = {
  verb: K1Info;
  [key: string]: K1Info;
}
export type K1StoreState = {
FormStatus: {isOpen: boolean, input: string};
  k1Table: K1TableModel;
  setK1Table: <K extends keyof K1TableModel>(args: { input: K; value: string }) => void;
  changeFormStatus: (args: { bol: boolean; input: string }) => void
};

const useK1Store = create<K1StoreState>((set, get) => ({
  FormStatus: {isOpen: false, input: ""},
  k1Table: {
    pronoun: {
      title: "pronoun",
      persianTitle: "شناسه",
      value: "",
      color: "#afb1b3",
      nextStep: "supplement",
      prevStep: "verb",
      order: 2,
      textInput: true,
      Options: [
        { titleOpt: "جمع", valueOpt: "جمع", idOpt: "1" },
        { titleOpt: "مفرد", valueOpt: "مفرد", idOpt: "2" }
    ],
      subOptions: [
          {titleSubOpt: "we" ,valueSubOpt:"we" ,idSubOpt:"1" ,idOpt:"1"},
          {titleSubOpt: "you" ,valueSubOpt:"you" ,idSubOpt:"2" ,idOpt:"1"},
          {titleSubOpt: "they" ,valueSubOpt:"they" ,idSubOpt:"3" ,idOpt:"1"},
          {titleSubOpt: "these" ,valueSubOpt:"these" ,idSubOpt:"4" ,idOpt:"1"},
          {titleSubOpt: "those" ,valueSubOpt:"those" ,idSubOpt:"5" ,idOpt:"1"},
          {titleSubOpt: "there" ,valueSubOpt:"there" ,idSubOpt:"6" ,idOpt:"1"},
          {titleSubOpt: "∅" ,valueSubOpt:"∅" ,idSubOpt:"15" ,idOpt:"1"},
        {titleSubOpt: "I" ,valueSubOpt:"I" ,idSubOpt:"7" ,idOpt:"2"},
        {titleSubOpt: "you" ,valueSubOpt:"you" ,idSubOpt:"8" ,idOpt:"2"},
        {titleSubOpt: "she" ,valueSubOpt:"she" ,idSubOpt:"9" ,idOpt:"2"},
        {titleSubOpt: "he" ,valueSubOpt:"he" ,idSubOpt:"10" ,idOpt:"2"},
        {titleSubOpt: "it" ,valueSubOpt:"it" ,idSubOpt:"11" ,idOpt:"2"},
        {titleSubOpt: "this" ,valueSubOpt:"this" ,idSubOpt:"12" ,idOpt:"2"},
        {titleSubOpt: "that" ,valueSubOpt:"that" ,idSubOpt:"13" ,idOpt:"2"},
        {titleSubOpt: "there" ,valueSubOpt:"there" ,idSubOpt:"14" ,idOpt:"2"},
        {titleSubOpt: "∅" ,valueSubOpt:"∅" ,idSubOpt:"16" ,idOpt:"2"},
    ],
    },
    verb: {
      title: "verb",
      persianTitle: "فعل",
      value: "",
      color: "#3498eb",
      nextStep: "pronoun",
      prevStep: "",
      order: 1,
      textInput: true,
      Options: null,
      subOptions: null,
    },
    supplement: {
      title: "supplement",
      persianTitle: "مکمل ها",
      value: "",
      color: "#afb1b3",
      nextStep: "",
      prevStep: "pronoun",
      order: 3,
      textInput: true,
      Options: [
        { titleOpt: "جمع", valueOpt: "جمع", idOpt: "1" },
        { titleOpt: "مفرد", valueOpt: "مفرد", idOpt: "2" },
        { titleOpt: "فعل مکمل", valueOpt: "فعل مکمل", idOpt: "3" },
        { titleOpt: "∅", valueOpt: "∅", idOpt: "4" },
    ],
      subOptions: [
        {titleSubOpt: "us" ,valueSubOpt:"us" ,idSubOpt:"1" ,idOpt:"1"},
        {titleSubOpt: "you" ,valueSubOpt:"you" ,idSubOpt:"2" ,idOpt:"1"},
        {titleSubOpt: "them" ,valueSubOpt:"them" ,idSubOpt:"3" ,idOpt:"1"},
        {titleSubOpt: "these" ,valueSubOpt:"these" ,idSubOpt:"4" ,idOpt:"1"},
        {titleSubOpt: "those" ,valueSubOpt:"those" ,idSubOpt:"5" ,idOpt:"1"},
        {titleSubOpt: "me" ,valueSubOpt:"me" ,idSubOpt:"6" ,idOpt:"2"},
        {titleSubOpt: "you" ,valueSubOpt:"you" ,idSubOpt:"7" ,idOpt:"2"},
        {titleSubOpt: "her" ,valueSubOpt:"her" ,idSubOpt:"8" ,idOpt:"2"},
        {titleSubOpt: "him" ,valueSubOpt:"him" ,idSubOpt:"9" ,idOpt:"2"},
        {titleSubOpt: "it" ,valueSubOpt:"it" ,idSubOpt:"10" ,idOpt:"2"},
        {titleSubOpt: "this" ,valueSubOpt:"this" ,idSubOpt:"11" ,idOpt:"2"},
        {titleSubOpt: "that" ,valueSubOpt:"that" ,idSubOpt:"12" ,idOpt:"2"},
        {titleSubOpt: "∅" ,valueSubOpt:"∅" ,idSubOpt:"13" ,idOpt:"2"},
    ],
    },
    
  },
  setK1Table: ({input,value}) => {
    const current = get().k1Table

    if (!(input in current)) return

    set({
      k1Table: {
        ...current,
        [input]: {
          ...current[input],
          value, 
        },
      },
    });
  },
  changeFormStatus: ({bol, input} : {bol: boolean, input: string}) => set({ FormStatus: {isOpen: bol, input} }),
}));
export default useK1Store;
