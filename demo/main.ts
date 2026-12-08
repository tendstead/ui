import { mount } from 'svelte';
import Demo from './Demo.svelte';
import FormControls from './FormControls.svelte';
import '@tendstead/ui/theme.css';
import './demo.css';
const showControls = new URLSearchParams(location.search).has('controls-demo');
mount(showControls ? FormControls : Demo, { target:document.getElementById('app')! });
