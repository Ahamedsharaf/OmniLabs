// Public videos currently shown on sharaf.bond, kept in the same order.
const media = (title, id) => ({ title, id });
export const portfolioVideoData = [
  { id: 'commercial', title: 'Commercial Ads', ratio: '16:9', items: [
    media('Airtel','31bd7ad2-d435-43d4-a12e-5a5ec1089a10'), media('Sun Crush','ad464762-6752-4e68-9c2e-f9703d797ccb'), media('Sauce','7969d9ed-36e5-48d2-bea8-99f831be4360'), media('PickMe','f2f3fe11-3c38-4910-bddf-cce8e988966b'), media('orangecrush','1274f22a-9287-4cb5-b43c-bd83d4b42230'), media('ForestKind','def5053d-c323-456d-b09b-580d9e5a1cfb')
  ]},
  { id: 'ugc', title: 'UGC Ads', ratio: '9:16', items: [
    media('Jenet','5733569d-6f32-4d5b-bb9b-a2035bfc4722'), media('CreVea','5bab8e77-431e-4d65-a51f-6e63b67a8c52'), media('Resberry','727a6950-3318-4a9f-89c9-e772ae9b9288'), media('Dielux','29c03ed3-5456-4ca8-8af0-779b5d743aaa'), media('Bred','c7f87706-a5d2-4a9a-9115-98caf509e2ab'), media('Bred','720ea810-00ba-4a18-aee4-404606d1508a'), media('Aftermagic','ec6a1d5c-dc62-4162-a100-0e468130a634'), media('Magic Food','83c9493a-fb04-4b6f-93e9-c956d873bdea'), media('Magic UCG','b455ed59-9e08-4649-b06f-1c8e2b8f4191'), media('Video 15','f1f24f03-bcef-4a28-bbd3-ca4947558a99'), media('Maagic Astra','0dacfbed-7bb3-4ba9-9abc-0fa387b0186a'), media('Prime Land','1916dc3b-9cd3-47ef-9942-d2d47aa3f69b'), media('Video 12','7a0e77fb-b0db-46ce-8e15-411b2c6999af'), media('Video 11','b918cc57-d82a-4a81-bb09-7ca27127c5fa'), media('Video 13','8cfb1ca1-1390-4d9f-96c8-9e56bc0d5343')
  ]},
  { id: 'hyper-motion', title: 'Hyper Motion', ratio: '16:9', items: [
    media('Sun Cush','1240a336-464e-4213-98a1-b674bb8065ee'), media('Ritz','5511483a-82ca-4e46-8283-c7e30c648fa8'), media('Watch','fedcc853-926a-4d32-994f-b0d2d5db3be6'), media('Glass','b9832575-6045-4225-8304-59c6fa1d3732'), media('Shoe','cfa30c87-64cf-4502-9779-e94ae277d68d'), media('bata','9e83ac11-50c6-4d4e-8f32-c55f9d43f57d')
  ]},
  { id: 'motion', title: 'Motion Design', ratio: '16:9', items: [media('Video 01','3f1293dd-dde8-4bbc-88ef-0b4cbdc92938'), media('Video 02','985f18d9-7aca-4718-acb5-c37a779ede88')]},
  { id: 'short-film', title: 'Short Film', ratio: '16:9', items: [media('de Soul','895ace95-4796-4649-9b65-2b25d6ca0b7b')]},
];
