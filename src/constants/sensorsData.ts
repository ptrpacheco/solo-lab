export const sensorsData = [
   {
      id: 0,
      name: "Sensor Alface Zona Norte",
      icon: { color: "#63A24C", type: "lettuce" },
      plantationType: "Alface",
      location: { latitude: -23.55052, longitude: -46.633308 },
      statistics: {
         temperature: 22.5,
         humidity: 65,
         acidity: 6.2,
         nitrogen: 40,
         phosphorus: 18,
         potassium: 32
      },
      isConnected: true
   },
   {
      id: 1,
      name: "Sensor Tomate Estufa 1",
      icon: { color: "#AC3838", type: "tomato" },
      plantationType: "Tomate",
      location: { latitude: -23.55123, longitude: -46.634512 },
      statistics: {
         temperature: 24.1,
         humidity: 58,
         acidity: 5.8,
         nitrogen: 35,
         phosphorus: 22,
         potassium: 29
      },
      isConnected: true
   },
   {
      id: 2,
      name: "Sensor Alface Zona Sul",
      icon: { color: "#63A24C", type: "lettuce" },
      plantationType: "Alface",
      location: { latitude: -23.55210, longitude: -46.632900 },
      statistics: {
         temperature: 21.8,
         humidity: 70,
         acidity: 6.5,
         nitrogen: 42,
         phosphorus: 20,
         potassium: 34
      },
      isConnected: false
   },
   {
      id: 3,
      name: "Sensor Milho Campo Principal",
      icon: { color: "#FFD700", type: "corn" },
      plantationType: "Milho",
      location: { latitude: -23.55300, longitude: -46.635000 },
      statistics: {
         temperature: 25.3,
         humidity: 60,
         acidity: 6.0,
         nitrogen: 38,
         phosphorus: 19,
         potassium: 30
      },
      isConnected: true
   },
   {
      id: 4,
      name: "Sensor Batata Lote 2",
      icon: { color: "#8B4513", type: "potato" },
      plantationType: "Batata",
      location: { latitude: -23.55450, longitude: -46.636200 },
      statistics: {
         temperature: 20.7,
         humidity: 72,
         acidity: 5.5,
         nitrogen: 45,
         phosphorus: 17,
         potassium: 28
      },
      isConnected: false
   }
]