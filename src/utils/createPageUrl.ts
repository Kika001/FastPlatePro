/**
 * Génère une URL de page avec les paramètres donnés.
 * @param baseUrl L'URL de base (ex: '/produits')
 * @param params Un objet contenant les paramètres de la query string
 * @returns L'URL complète avec les paramètres
 */
export function createPageUrl(baseUrl: string, params?: Record<string, string | number | boolean | undefined>): string {
    if (!params || Object.keys(params).length === 0) {
        return baseUrl;
    }
    const queryString = Object.entries(params)
        .filter(([value]) => value !== undefined && value !== null)
        .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`)
        .join('&');
        return `${baseUrl}?${queryString}`;
    }