import dotenv from "dotenv";
import { connectDB } from "../db/connect.js";
import { Plant } from "../models/Plant.js";

dotenv.config();

const data = [
  {"name":"Money Plant (Pothos)","price":299,"categories":["Indoor","Home Decor","Air Purifying","Low Light","Hanging","Tabletop"],"inStock":true,"imageUrl":""},
  {"name":"Snake Plant (Sansevieria)","price":399,"categories":["Indoor","Air Purifying","Low Light","Home Decor"],"inStock":true,"imageUrl":""},
  {"name":"Areca Palm","price":799,"categories":["Indoor","Air Purifying","Foliage","Home Decor"],"inStock":true,"imageUrl":""},
  {"name":"ZZ Plant (Zamioculcas)","price":649,"categories":["Indoor","Low Light","Air Purifying","Home Decor"],"inStock":true,"imageUrl":""},
  {"name":"Peace Lily","price":499,"categories":["Indoor","Flowering","Air Purifying","Home Decor"],"inStock":true,"imageUrl":""},
  {"name":"Aloe Vera","price":249,"categories":["Succulent","Indoor","Outdoor","Medicinal"],"inStock":true,"imageUrl":""},
  {"name":"Jade Plant","price":349,"categories":["Succulent","Indoor","Home Decor","Tabletop"],"inStock":true,"imageUrl":""},
  {"name":"Rubber Plant (Ficus elastica)","price":699,"categories":["Indoor","Foliage","Home Decor"],"inStock":true,"imageUrl":""},
  {"name":"Spider Plant","price":299,"categories":["Indoor","Air Purifying","Hanging","Low Light"],"inStock":true,"imageUrl":""},
  {"name":"Lucky Bamboo","price":299,"categories":["Indoor","Home Decor","Tabletop"],"inStock":true,"imageUrl":""},
  {"name":"Boston Fern","price":349,"categories":["Indoor","Hanging","Air Purifying"],"inStock":true,"imageUrl":""},
  {"name":"Bougainvillea","price":199,"categories":["Outdoor","Flowering","Balcony"],"inStock":true,"imageUrl":""},
  {"name":"Hibiscus","price":199,"categories":["Outdoor","Flowering","Balcony"],"inStock":true,"imageUrl":""},
  {"name":"Rose (Desi)","price":249,"categories":["Outdoor","Flowering","Balcony"],"inStock":true,"imageUrl":""},
  {"name":"Marigold","price":99,"categories":["Outdoor","Flowering","Balcony"],"inStock":true,"imageUrl":""},
  {"name":"Lavender","price":399,"categories":["Outdoor","Herb","Fragrant"],"inStock":true,"imageUrl":""},
  {"name":"Basil (Tulsi)","price":99,"categories":["Outdoor","Herb","Medicinal"],"inStock":true,"imageUrl":""},
  {"name":"Mint (Pudina)","price":79,"categories":["Outdoor","Herb","Culinary"],"inStock":true,"imageUrl":""},
  {"name":"Coriander (Dhaniya)","price":79,"categories":["Outdoor","Herb","Culinary"],"inStock":true,"imageUrl":""},
  {"name":"Adenium (Desert Rose)","price":599,"categories":["Outdoor","Succulent","Flowering"],"inStock":true,"imageUrl":""},
  {"name":"Grafted Cactus","price":249,"categories":["Cactus","Succulent","Indoor","Tabletop"],"inStock":true,"imageUrl":""},
  {"name":"Echeveria","price":299,"categories":["Succulent","Indoor","Tabletop"],"inStock":true,"imageUrl":""},
  {"name":"Haworthia","price":249,"categories":["Succulent","Indoor","Tabletop","Low Light"],"inStock":true,"imageUrl":""},
  {"name":"Sedum","price":199,"categories":["Succulent","Outdoor","Balcony"],"inStock":true,"imageUrl":""},
  {"name":"Portulaca","price":99,"categories":["Outdoor","Flowering","Balcony"],"inStock":true,"imageUrl":""},
  {"name":"Ixora","price":249,"categories":["Outdoor","Flowering"],"inStock":true,"imageUrl":""},
  {"name":"Kalanchoe","price":349,"categories":["Succulent","Flowering","Indoor"],"inStock":true,"imageUrl":""},
  {"name":"Aglaonema (Chinese Evergreen)","price":549,"categories":["Indoor","Foliage","Air Purifying","Low Light"],"inStock":true,"imageUrl":""},
  {"name":"Philodendron Heartleaf","price":449,"categories":["Indoor","Hanging","Foliage","Home Decor"],"inStock":true,"imageUrl":""},
  {"name":"Pothos 'Neon'","price":329,"categories":["Indoor","Hanging","Home Decor","Low Light"],"inStock":true,"imageUrl":""},
  {"name":"Monstera Deliciosa","price":1299,"categories":["Indoor","Foliage","Home Decor"],"inStock":true,"imageUrl":""},
  {"name":"Fiddle Leaf Fig","price":1499,"categories":["Indoor","Foliage","Home Decor"],"inStock":true,"imageUrl":""},
  {"name":"Schefflera (Umbrella Plant)","price":599,"categories":["Indoor","Foliage"],"inStock":true,"imageUrl":""},
  {"name":"Croton","price":399,"categories":["Indoor","Outdoor","Foliage","Home Decor"],"inStock":true,"imageUrl":""},
  {"name":"Jasmine (Mogra)","price":299,"categories":["Outdoor","Flowering","Fragrant","Balcony"],"inStock":true,"imageUrl":""},
  {"name":"Chrysanthemum","price":199,"categories":["Outdoor","Flowering","Balcony"],"inStock":true,"imageUrl":""},
  {"name":"Aparajita (Clitoria)","price":149,"categories":["Outdoor","Flowering","Climber"],"inStock":true,"imageUrl":""},
  {"name":"Morning Glory","price":149,"categories":["Outdoor","Flowering","Climber"],"inStock":true,"imageUrl":""},
  {"name":"Money Plant N'Joy","price":349,"categories":["Indoor","Hanging","Home Decor"],"inStock":true,"imageUrl":""},
  {"name":"Syngonium","price":299,"categories":["Indoor","Foliage","Low Light"],"inStock":true,"imageUrl":""},
  {"name":"Dieffenbachia","price":399,"categories":["Indoor","Foliage","Home Decor"],"inStock":true,"imageUrl":""},
  {"name":"Areca Palm 'Dwarf'","price":599,"categories":["Indoor","Foliage","Air Purifying"],"inStock":true,"imageUrl":""},
  {"name":"Bonsai Ficus","price":1999,"categories":["Indoor","Bonsai","Home Decor","Tabletop"],"inStock":true,"imageUrl":""},
  {"name":"Banana Plant (Dwarf)","price":799,"categories":["Outdoor","Balcony"],"inStock":true,"imageUrl":""},
  {"name":"Neem (Azadirachta)","price":249,"categories":["Outdoor","Medicinal"],"inStock":true,"imageUrl":""},
  {"name":"Papaya","price":199,"categories":["Outdoor","Edible"],"inStock":true,"imageUrl":""},
  {"name":"Mango (Grafted)","price":599,"categories":["Outdoor","Edible"],"inStock":true,"imageUrl":""},
  {"name":"Lemon (Citrus)","price":299,"categories":["Outdoor","Edible","Balcony"],"inStock":true,"imageUrl":""},
  {"name":"Areca Nut Palm","price":899,"categories":["Outdoor","Foliage"],"inStock":true,"imageUrl":""},
  {"name":"Curry Leaf","price":199,"categories":["Outdoor","Herb","Edible"],"inStock":true,"imageUrl":""},
  {"name":"Pandanus","price":299,"categories":["Outdoor","Foliage"],"inStock":true,"imageUrl":""},
  {"name":"Coleus","price":149,"categories":["Outdoor","Foliage","Balcony"],"inStock":true,"imageUrl":""},
  {"name":"Calathea","price":699,"categories":["Indoor","Foliage","Low Light","Home Decor"],"inStock":true,"imageUrl":""},
  {"name":"Peperomia","price":349,"categories":["Indoor","Foliage","Tabletop"],"inStock":true,"imageUrl":""},
  {"name":"String of Pearls","price":449,"categories":["Succulent","Hanging","Indoor"],"inStock":true,"imageUrl":""},
  {"name":"String of Hearts","price":449,"categories":["Succulent","Hanging","Indoor"],"inStock":true,"imageUrl":""},
  {"name":"Cactus 'Golden Barrel'","price":399,"categories":["Cactus","Succulent","Indoor","Tabletop"],"inStock":true,"imageUrl":""},
  {"name":"Opuntia (Prickly Pear)","price":299,"categories":["Cactus","Succulent","Outdoor"],"inStock":true,"imageUrl":""},
  {"name":"Aloe 'Tiger Tooth'","price":299,"categories":["Succulent","Indoor","Tabletop"],"inStock":true,"imageUrl":""},
  {"name":"Pachira Money Tree","price":899,"categories":["Indoor","Home Decor","Foliage"],"inStock":true,"imageUrl":""},
  {"name":"Dracaena Compacta","price":549,"categories":["Indoor","Air Purifying","Home Decor"],"inStock":true,"imageUrl":""},
  {"name":"Dracaena Fragrans","price":649,"categories":["Indoor","Air Purifying","Home Decor"],"inStock":true,"imageUrl":""},
  {"name":"Areca Palm 'Golden'","price":999,"categories":["Indoor","Foliage","Air Purifying"],"inStock":true,"imageUrl":""},
  {"name":"Ponytail Palm","price":799,"categories":["Indoor","Succulent","Home Decor"],"inStock":true,"imageUrl":""},
  {"name":"Dumb Cane 'Tropic Snow'","price":499,"categories":["Indoor","Foliage"],"inStock":true,"imageUrl":""},
  {"name":"Rhoeo (Moses-in-the-cradle)","price":249,"categories":["Outdoor","Foliage","Balcony"],"inStock":true,"imageUrl":""},
  {"name":"Tradescantia Zebrina","price":249,"categories":["Indoor","Hanging","Foliage"],"inStock":true,"imageUrl":""},
  {"name":"Poinsettia","price":349,"categories":["Indoor","Flowering","Home Decor"],"inStock":true,"imageUrl":""},
  {"name":"Anthurium","price":899,"categories":["Indoor","Flowering","Home Decor"],"inStock":true,"imageUrl":""},
  {"name":"Geranium","price":249,"categories":["Outdoor","Flowering","Balcony"],"inStock":true,"imageUrl":""},
  {"name":"Petunia","price":149,"categories":["Outdoor","Flowering","Balcony"],"inStock":true,"imageUrl":""},
  {"name":"Aster","price":199,"categories":["Outdoor","Flowering"],"inStock":true,"imageUrl":""},
  {"name":"Oleander","price":249,"categories":["Outdoor","Flowering"],"inStock":true,"imageUrl":""},
  {"name":"Schefflera Arboricola","price":649,"categories":["Indoor","Foliage"],"inStock":true,"imageUrl":""},
  {"name":"Raven ZZ","price":899,"categories":["Indoor","Low Light","Home Decor"],"inStock":true,"imageUrl":""},
  {"name":"Sansevieria 'Laurentii'","price":499,"categories":["Indoor","Air Purifying","Low Light"],"inStock":true,"imageUrl":""},
  {"name":"Areca Palm 'Butterfly'","price":899,"categories":["Indoor","Foliage","Air Purifying"],"inStock":true,"imageUrl":""},
  {"name":"Bird of Paradise","price":1599,"categories":["Indoor","Foliage","Home Decor"],"inStock":true,"imageUrl":""},
  {"name":"Philodendron Birkin","price":899,"categories":["Indoor","Foliage","Home Decor"],"inStock":true,"imageUrl":""},
  {"name":"Alocasia Polly","price":799,"categories":["Indoor","Foliage","Home Decor"],"inStock":true,"imageUrl":""},
  {"name":"Cordyline","price":499,"categories":["Outdoor","Foliage"],"inStock":true,"imageUrl":""},
  {"name":"Ficus Benjamina","price":899,"categories":["Indoor","Foliage"],"inStock":true,"imageUrl":""},
  {"name":"Schefflera Amate","price":949,"categories":["Indoor","Foliage"],"inStock":true,"imageUrl":""},
  {"name":"Caladium","price":449,"categories":["Outdoor","Foliage","Balcony"],"inStock":true,"imageUrl":""},
  {"name":"Coleus Rainbow","price":199,"categories":["Outdoor","Foliage","Balcony"],"inStock":true,"imageUrl":""},
  {"name":"Tradescantia Nanouk","price":449,"categories":["Indoor","Hanging","Foliage"],"inStock":true,"imageUrl":""},
  {"name":"String of Dolphins","price":499,"categories":["Succulent","Hanging","Indoor"],"inStock":true,"imageUrl":""},
  {"name":"Aeonium","price":349,"categories":["Succulent","Outdoor","Tabletop"],"inStock":true,"imageUrl":""}
];

async function run() {
  try {
    if (!process.env.MONGODB_URI) throw new Error("MONGODB_URI missing");
    await connectDB(process.env.MONGODB_URI);
    await Plant.deleteMany({});
    await Plant.insertMany(data);
    console.log(`✅ Seeded ${data.length} plants`);
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

run();
