import { LightningElement } from 'lwc';
import searchAccounts from '@salesforce/apex/AccountSearchController.searchAccounts';

const COLUMNS = [
    { label: 'Account name', fieldName: 'Name' },
    { label: 'Phone', fieldName: 'Phone', type: 'phone' },
    { label: 'Industry', fieldName: 'Industry' },
    { label: 'Account number', fieldName: 'AccountNumber' }
];

export default class AccountSearchImmediate extends LightningElement {
    searchTerm = '';
    accounts = [];
    columns = COLUMNS;
    isLoading = false;
    errorMessage = '';
    hasSearched = false;
    requestSequence = 0;

    get hasResults() {
        return this.accounts.length > 0;
    }

    get showEmptyState() {
        return this.hasSearched && !this.isLoading && !this.hasResults;
    }

    handleSearchChange(event) {
        this.searchTerm = event.target.value;
        this.accounts = [];
        this.errorMessage = '';
        this.hasSearched = false;

        const requestId = ++this.requestSequence;
        const searchTerm = this.searchTerm.trim();
        if (!searchTerm) {
            this.isLoading = false;
            return;
        }

        this.isLoading = true;
        searchAccounts({ searchTerm })
            .then((results) => {
                if (requestId !== this.requestSequence) {
                    return;
                }
                this.accounts = results;
                this.hasSearched = true;
            })
            .catch((error) => {
                if (requestId !== this.requestSequence) {
                    return;
                }
                this.errorMessage = error?.body?.message || 'Unable to search accounts.';
            })
            .finally(() => {
                if (requestId === this.requestSequence) {
                    this.isLoading = false;
                }
            });
    }
}
