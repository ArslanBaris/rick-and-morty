import { GraphQLClient } from 'graphql-request';
import { API_URL } from '@/config/constants';

// GraphQL Client instance - tüm projede kullanılacak
export const graphqlClient = new GraphQLClient(API_URL || '');

// İhtiyaç halinde headers eklemek için yardımcı fonksiyon
export const setGraphQLHeaders = (headers: Record<string, string>) => {
  graphqlClient.setHeaders(headers);
};

// İhtiyaç halinde authentication token eklemek için
export const setAuthToken = (token: string) => {
  graphqlClient.setHeader('Authorization', `Bearer ${token}`);
};

// Token'ı temizlemek için
export const clearAuthToken = () => {
  graphqlClient.setHeader('Authorization', '');
};
