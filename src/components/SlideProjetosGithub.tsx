'use client';

import axios from "axios";
import { useEffect, useState } from "react";
import { IGithub, ProjetoGithub } from "./ProjetoGithub";
import { Slide } from "./Slide";

export const SlidesProjetosGithub = () => {
  const [data, setData] = useState<IGithub[]>([]);

  useEffect(() => {
    handleData().then((data) => setData(data));
  }, []);

  const fetchData = async () => {
    const { data } = await axios.get(`https://api.github.com/users/hugodesenv/repos`);
    return data;
  }

  const handleData = async (): Promise<IGithub[]> => {
    const projects = await fetchData();
    return projects?.map(({ name, description, html_url }: any) => {
      return {
        titulo: name,
        subtitulo: description,
        link: html_url
      }
    }) ?? [];
  }

  const itensSlides = data.map(({ titulo, subtitulo, link }) => {
    return {
      id: link,
      children: <ProjetoGithub titulo={titulo} subtitulo={subtitulo} link={link} />
    }
  });

  return <Slide data={itensSlides} key='projetos-github-slides' />;
}