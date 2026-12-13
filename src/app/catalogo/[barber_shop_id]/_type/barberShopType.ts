export default interface barberShopType {
  barber_id: string;
  barber_shop_id: string;
  barber_shop_name: string;
  cep: string;
  city: string;
  cnpj: string;
  description: string;
  rating: number;
  state: string;
  street_address: string;
  street_number: string;
  bannerBarberShop: string;
}

export interface AddressType {
  cep?: string;
  oldState: string;
  oldCity: string;
  oldStreet_address: string;
  newState: string;
  newCity: string;
  newStreet_address: string;
}
