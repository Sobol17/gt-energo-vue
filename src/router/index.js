import { createRouter, createWebHistory } from 'vue-router'
import VideoView from '../views/VideoView.vue'
import ServiceView from "@/views/ServiceView.vue";
import ActivityView from "@/views/ActivityView.vue";
import MapView from "@/views/MapView.vue";
import StationsView from "@/views/StationsView.vue";
import OperationView from "@/views/OperationView.vue";
import FirstMonoView from "@/views/first-monoblock/FirstMonoView.vue";
import FirstMonoDetailView from "@/views/first-monoblock/FirstMonoDetailView.vue";
import SecondMonoView from "@/views/second-monoblock/SecondMonoView.vue";
import SecondMonoDetailView from "@/views/second-monoblock/SecondMonoDetailView.vue";
import ThirdMonoView from "@/views/third-monoblock/ThirdMonoView.vue";
import ThirdMonoDetailView from "@/views/third-monoblock/ThirdMonoDetailView.vue";
import FourthMonoView from "@/views/fourth-monoblock/FourthMonoView.vue";
import FourthMonoDetailView from "@/views/fourth-monoblock/FourthMonoDetailView.vue";
import FormView from "@/views/FormView.vue";
import QuestionnaireView from "@/views/QuestionnaireView.vue";
import StationVideoView from "@/components/VideoModal.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: VideoView
    },
    {
      path: '/service',
      name: 'service',
      component: ServiceView
    },
    {
      path: '/activity',
      name: 'activity',
      component: ActivityView
    },
    {
      path: '/map',
      name: 'map',
      component: MapView
    },
    {
      path: '/stations',
      name: 'stations',
      component: StationsView
    },
    {
      path: '/operation',
      name: 'operation',
      component: OperationView
    },
    {
      path: '/gt-009gt',
      name: 'gt-009gt',
      component: FirstMonoView,
    },
    {
      path: '/gt-009gt-detail',
      name: 'gt-009gt-detail',
      component: FirstMonoDetailView,
    },
    {
      path: '/gt-009gth',
      name: 'gt-009gth',
      component: SecondMonoView,
    },
    {
      path: '/gt-009gth-detail',
      name: 'gt-009gth-detail',
      component: SecondMonoDetailView,
    },
    {
      path: '/gt-009gt-arctic',
      name: 'gt-009gt-arctic',
      component: ThirdMonoView,
    },
    {
      path: '/gt-009gt-arctic-detail',
      name: 'gt-009gt-arctic-detail',
      component: ThirdMonoDetailView,
    },
    {
      path: '/turbine',
      name: 'turbine',
      component: FourthMonoView,
    },
    {
      path: '/turbine-detail',
      name: 'turbine-detail',
      component: FourthMonoDetailView,
    },
    {
      path: '/request',
      name: 'request',
      component: FormView,
    },
    {
      path: '/questionnaire',
      name: 'questionnaire',
      component: QuestionnaireView,
    },
  ]
})

export default router
