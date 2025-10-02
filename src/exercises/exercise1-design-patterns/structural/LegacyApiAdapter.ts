// Legacy system with an incompatible interface
class LegacyXmlApi {
    public fetchUserDataInXml(): string {
        return '<user><name>John Doe</name><id>123</id></user>';
    }
}

// Modern application's expected interface
interface IModernUser {
    userName: string;
    userId: number;
}

/**
 * The Adapter makes the LegacyXmlApi's interface compatible with the
 * IModernUser interface.
 */
export class LegacyApiAdapter {
    private legacyApi: LegacyXmlApi;

    constructor() {
        this.legacyApi = new LegacyXmlApi();
    }

    public getUserData(): IModernUser {
        const xmlData = this.legacyApi.fetchUserDataInXml();
        // In a real scenario, a robust XML parser would be used.
        const userName = xmlData.match(/<name>(.*?)<\/name>/)?.[1] || 'N/A';
        const userId = parseInt(xmlData.match(/<id>(.*?)<\/id>/)?.[1] || '0', 10);

        return { userName, userId };
    }
}