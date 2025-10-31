<script setup>
import { reactive, watch } from 'vue'

const props = defineProps({ line: Object })
const emit = defineEmits(['update','remove'])
const local = reactive({ ...props.line })

watch(local, (v) => emit('update', v), { deep: true })
</script>
