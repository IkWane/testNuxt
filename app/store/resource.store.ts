export const useResourceStore = defineStore('resources', {
    state: () => ({
        selected: 'home',
        user: {
            profile: {
                username: null,
                password: null
            },
            isConnected: false
        },
        langfr: false,
        sectionHeight: null
    }),
    getters: {
        
    },
    actions: {}
});