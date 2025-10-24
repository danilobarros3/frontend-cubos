import * as yup from "yup";

export const createMovieSchema = yup.object().shape({
  title: yup.string().required("Título é obrigatório"),
  popularity: yup
    .number()
    .min(0, "Popularidade deve ser maior ou igual a 0")
    .max(10, "Popularidade deve ser menor ou igual a 10")
    .required("Popularidade é obrigatória"),
  duration: yup
    .number()
    .min(1, "Duração deve ser maior que 0")
    .required("Duração é obrigatória"),
  releaseDate: yup.string().required("Data de lançamento é obrigatória"),
  synopsis: yup
    .string()
    .min(10, "Sinopse deve ter pelo menos 10 caracteres")
    .required("Sinopse é obrigatória"),
  imageFile: yup
    .mixed()
    .test("fileType", "Apenas arquivos de imagem são permitidos", (value) => {
      if (!value) return false;
      return value instanceof File && value.type.startsWith("image/");
    })
    .test("fileSize", "O arquivo deve ter no máximo 5MB", (value) => {
      if (!value) return false;
      return value instanceof File && value.size <= 5 * 1024 * 1024;
    })
    .required("Imagem é obrigatória"),
  budget: yup
    .number()
    .min(0, "Orçamento deve ser maior ou igual a 0")
    .required("Orçamento é obrigatório"),
  originalLanguage: yup.string().required("Idioma original é obrigatório"),
  vote: yup
    .number()
    .min(0, "Voto deve ser maior ou igual a 0")
    .max(10, "Voto deve ser menor ou igual a 10")
    .required("Voto é obrigatório"),
  revenue: yup
    .number()
    .min(0, "Receita deve ser maior ou igual a 0")
    .required("Receita é obrigatória"),
  genres: yup
    .array(yup.string())
    .min(1, "Pelo menos um gênero deve ser selecionado")
    .required("Gêneros são obrigatórios"),
  trailerUrl: yup
    .string()
    .url("URL do trailer deve ser válida")
    .required("URL do trailer é obrigatória"),
});

export const editMovieSchema = yup.object().shape({
  title: yup.string().required("Título é obrigatório"),
  popularity: yup
    .number()
    .min(0, "Popularidade deve ser maior ou igual a 0")
    .max(10, "Popularidade deve ser menor ou igual a 10")
    .required("Popularidade é obrigatória"),
  duration: yup
    .number()
    .min(1, "Duração deve ser maior que 0")
    .required("Duração é obrigatória"),
  releaseDate: yup.string().required("Data de lançamento é obrigatória"),
  synopsis: yup
    .string()
    .min(10, "Sinopse deve ter pelo menos 10 caracteres")
    .required("Sinopse é obrigatória"),
  imageFile: yup
    .mixed()
    .test("fileType", "Apenas arquivos de imagem são permitidos", (value) => {
      if (!value) return true;
      return value instanceof File && value.type.startsWith("image/");
    })
    .test("fileSize", "O arquivo deve ter no máximo 5MB", (value) => {
      if (!value) return true;
      return value instanceof File && value.size <= 5 * 1024 * 1024;
    })
    .nullable(), 
  budget: yup
    .number()
    .min(0, "Orçamento deve ser maior ou igual a 0")
    .required("Orçamento é obrigatório"),
  originalLanguage: yup.string().required("Idioma original é obrigatório"),
  vote: yup
    .number()
    .min(0, "Voto deve ser maior ou igual a 0")
    .max(10, "Voto deve ser menor ou igual a 10")
    .required("Voto é obrigatório"),
  revenue: yup
    .number()
    .min(0, "Receita deve ser maior ou igual a 0")
    .required("Receita é obrigatória"),
  genres: yup
    .array(yup.string())
    .min(1, "Pelo menos um gênero deve ser selecionado")
    .required("Gêneros são obrigatórios"),
  trailerUrl: yup
    .string()
    .url("URL do trailer deve ser válida")
    .required("URL do trailer é obrigatória"),
});

export const initialValuesCreateMovie = {
  title: "",
  popularity: 0,
  duration: 0,
  releaseDate: "",
  synopsis: "",
  imageFile: null as File | null,
  budget: 0,
  originalLanguage: "",
  vote: 0,
  revenue: 0,
  genres: [] as string[],
  trailerUrl: "",
};
