// src/data/heritageData.js
import bolinaoChurch from '../assets/j.jpg';
import capeBolinao from '../assets/er.jpg';
import taraFalls from '../assets/jer.jpg';
import patarBeach from '../assets/patar.jpg';
import bolinaoFalls from '../assets/falls1.jpg';
import enchantedCave from '../assets/cave.jpg';

export const heritageData = {
  iconic: [
    {
      id: 1,
      title: "St. James the Great Parish Church",
      description: "One of the oldest churches in the Philippines (built in 1609), made from coral stones and known for its strong Spanish-era architecture.",
      category: "Religious / Historical",
      image: bolinaoChurch,
    },
    {
      id: 2,
      title: "Cape Bolinao Lighthouse",
      description: "A historic lighthouse built in 1905, standing on a hill with a wide ocean view and symbolizing Bolinao’s maritime past.",
      category: "Monument / Historical",
      image: capeBolinao,
    },
    {
      id: 3,
      title: "Tara Falls Rock Formations",
      description: "Known for its unique rock formations shaped by wind and waves over time, this area reflects the natural heritage and geological history of Bolinao.",
      category: "Heritage / Geological",
      image: taraFalls,
    },
  ],

  tourist: [
    {
      id: 4,
      title: "Patar Beach",
      description: "Famous for its white sand and golden sunset, Patar Beach is one of the most visited attractions in Bolinao, perfect for relaxing and swimming.",
      category: "Beach",
      image: patarBeach,
    },
    {
      id: 5,
      title: "Bolinao Falls",
      description: "A series of waterfalls with cool, clear water surrounded by nature—perfect for swimming and adventure trips.",
      category: "Nature / Adventure",
      image: bolinaoFalls,
    },
    {
      id: 6,
      title: "Enchanted Cave",
      description: "A unique cave with clear underground water pools, where visitors can swim and explore limestone formations.",
      category: "Nature / Cave",
      image: enchantedCave,
    },
  ]
};