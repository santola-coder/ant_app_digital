<template>
    <div>
        <div class="position-sticky top-0 header">
            <Navbar />
        </div>
        <div>
            <RouterView />
        </div>
        <div>
            <Footer />
        </div>
    </div>
</template>
<style scoped>
.header {
    z-index: 999;
}
</style>