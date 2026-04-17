<script setup>
import {toRefs} from "vue";

const props = defineProps({developerCount: {type: Number, required: true}});
const {developerCount }= toRefs(props);
</script>

<template>

</template>
<div>
<p>Developers registered: {(developerCount</p>
<p><b>Note:</b> Unknow developer are not considered.</p>
</div>
<style scoped>

</style>