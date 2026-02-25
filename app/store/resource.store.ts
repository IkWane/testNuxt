export const useResourceStore = defineStore('resources', {
    state: () => ({
        selected: 'home',
        current_user: {
            profile: {
                username: null,
                password: null
            },
            isConnected: false
        },
        users: [],
        langfr: false,
        sectionHeight: null
    }),
    getters: {
        
    },
    actions: {}
});