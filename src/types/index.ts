export interface Project {
  id: number;
  title: string;
  shortDescription: string;
  longDescription: string;
  imageUrl: string;
  projectUrl: string;
}

export interface CarouselItem {
  id: number;
  title: string;
  date: string;
  imageUrl: string;
  description: string;
}

export interface Commit {
  sha: string;
  commit: {
    message: string;
    author: {
      name: string;
      date: string;
    };
  };
  html_url: string;
}