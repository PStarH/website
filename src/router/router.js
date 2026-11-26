import { createWebHashHistory, createRouter } from "vue-router";
import store from "../store/store";

const routes = [
    {
        path: "/",
        name: "website-layout",
        component: () => store.state.display.isMobile ? import('../components/mLayout.vue') : import('../components/layout.vue'),
        children: [
            {
                path: "",
                name: "landing",
                component: () => store.state.display.isMobile ? import('../components/landing/mLanding.vue') : import('../components/landing/landing.vue')
            },
            {
                path: "work",
                name: "work",
                component: () => import('../components/work/WorkIndex.vue')
            },
            {
                path: "work/:slug",
                name: "work-detail",
                component: () => import('../components/work/WorkDetail.vue'),
                props: true,
                meta: { nav: 'work' }
            },
            {
                path: "project",
                name: "project",
                component: () => store.state.display.isMobile ? import('../components/project/landing/mLanding.vue') : import('../components/project/landing/landing.vue')
            },
            {
                path: "projects",
                name: "projects",
                component: () => store.state.display.isMobile ? import('../components/project/mProject.vue') : import('../components/project/project.vue'),
                children: [
                    {
                        path: "fire-escape",
                        name: "projects-fireEscape",
                        component: () => store.state.display.isMobile ? import('../components/project/algorithms/mFireEscape.vue') : import('../components/project/algorithms/fireEscape.vue')
                    },
                    {
                        path: "reversi",
                        name: "projects-reversi",
                        component: () => store.state.display.isMobile ? import('../components/project/algorithms/mReversi.vue') : import('../components/project/algorithms/Reversi.vue')
                    },
                    {
                        path: "dfs-maze",
                        name: "projects-dfs",
                        component: () => store.state.display.isMobile ? import('../components/project/algorithms/mDfs.vue') : import('../components/project/algorithms/dfs.vue')
                    },
                    {
                        path: "dynamic-programming",
                        name: "projects-dp",
                        component: () => store.state.display.isMobile ? import('../components/project/algorithms/mDynamicProgramming.vue') : import('../components/project/algorithms/dynamicProgramming.vue')
                    }
                ]
            },
            {
                path: "about",
                name: "about",
                component: () => store.state.display.isMobile ? import('../components/about/mAbout.vue') : import('../components/about/about.vue')
            },
            // {
            //     path: "competition",
            //     name: "competition",
            //     component: () => store.state.display.isMobile ? import('../components/competition/mCompetition.vue') : import('../components/competition/competition.vue')
            // },
            {
                path: "activity",
                name: "activity",
                component: () => store.state.display.isMobile ? import('../components/activity/mActivity.vue') : import('../components/activity/activity.vue')
            }
        ]
    },
];

const router = createRouter({
    history: createWebHashHistory("/"),
    routes,
});

router.afterEach(() => {
    // Use setTimeout to ensure the new component is mounted before scrolling
    setTimeout(() => {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    }, 0)
})

export default router;
