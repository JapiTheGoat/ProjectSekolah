import React from 'react';
import { ScrollView, SafeAreaView, StyleSheet } from 'react-native';

import { LatihanKondisiAll } from '../latihan/2-kondisi/kondisi';

import { LatihanLoopingAll } from '../latihan/3-looping/looping';

import { Soal1Array, Soal2ManipulasiArray } from '../latihan/4-array/array';

import { SoalFunctionObject, SoalPromise, SoalClass } from '../latihan/5-function/function';

import { UserCard, LoginForm, ProductList, ScrollAndModal } from '../latihan/component/component';

export default function Index() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        {/* === MODUL 2: KONDISI === */}
        <LatihanKondisiAll />

        {/* === MODUL 3: LOOPING === */}
        <LatihanLoopingAll />

        {/* === MODUL 4: ARRAY === */}
        <Soal1Array />
        <Soal2ManipulasiArray />

        {/* === MODUL 5: FUNCTION, OBJECT, CLASS, PROMISE === */}
        <SoalFunctionObject />
        <SoalPromise />
        <SoalClass />

        {/* === COMPONENT UI === */}
        <UserCard name="Ahmad" status="Aktif" />
        <LoginForm />
        <ProductList />
        <ScrollAndModal />

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  scrollContent: { padding: 15, paddingBottom: 50 }
});