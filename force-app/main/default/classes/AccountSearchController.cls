public with sharing class AccountSearchController {
    @AuraEnabled(cacheable=true)
    public static List<Account> searchAccounts(String searchTerm) {
        String normalizedTerm = searchTerm == null ? '' : searchTerm.trim();
        if (String.isBlank(normalizedTerm)) {
            return new List<Account>();
        }

        String searchPattern = '%' + normalizedTerm + '%';
        return [
            SELECT Id, Name, Phone, Industry, AccountNumber
            FROM Account
            WHERE Name LIKE :searchPattern
            ORDER BY Name
            LIMIT 50
        ];
    }
}
