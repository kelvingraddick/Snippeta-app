import React, { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { AppState, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import banner from '../helpers/banner';
import { dismissPromotedApp, isHomePromotionEligible, isPromotionVisible, openPromotedApp, recordPromotionImpression } from '../helpers/promotions';

const PromotedAppCard = forwardRef(({ app, placement, themer, listRef }, ref) => {
  const { t } = useTranslation('common');
  const isFocused = useIsFocused();
  const [visible, setVisible] = useState(placement === 'settings');
  const [busy, setBusy] = useState(false);
  const cardRef = useRef(null);
  const busyRef = useRef(false);
  const focusedRef = useRef(isFocused);
  focusedRef.current = isFocused;

  useEffect(() => {
    if (placement !== 'home' || !isFocused) { return; }
    let active = true;
    isHomePromotionEligible(app.id)
      .then(eligible => { if (active) { setVisible(eligible); } })
      .catch(error => console.error('Unable to load app promotion:', error));
    return () => { active = false; };
  }, [app.id, placement, isFocused]);

  const checkVisibility = useCallback(() => {
    if (!visible || !focusedRef.current || AppState.currentState !== 'active') { return; }
    const viewport = listRef.current?.getScrollResponder?.()?.getNativeScrollRef?.();
    viewport?.measureInWindow?.((x, y, width, height) => {
      cardRef.current?.measureInWindow?.((cardX, cardY, cardWidth, cardHeight) => {
        if (focusedRef.current && AppState.currentState === 'active' && isPromotionVisible(
          { x: cardX, y: cardY, width: cardWidth, height: cardHeight },
          { x, y, width, height },
        )) {
          recordPromotionImpression(app.id, placement);
        }
      });
    });
  }, [app.id, placement, listRef, visible]);

  useImperativeHandle(ref, () => ({ checkVisibility }), [checkVisibility]);

  useEffect(() => {
    const frame = requestAnimationFrame(checkVisibility);
    const listener = AppState.addEventListener('change', state => {
      if (state === 'active') { checkVisibility(); }
    });
    return () => {
      cancelAnimationFrame(frame);
      listener.remove();
    };
  }, [checkVisibility, isFocused]);

  const handleAction = async dismiss => {
    if (busyRef.current) { return; }
    busyRef.current = true;
    setBusy(true);
    try {
      if (dismiss) { await dismissPromotedApp(app); }
      else { await openPromotedApp(app, placement); }
      if (placement === 'home') { setVisible(false); }
    } catch (error) {
      banner.showErrorMessage(t(`promotions.${dismiss ? 'dismissFailed' : 'openFailed'}`));
    } finally {
      busyRef.current = false;
      setBusy(false);
    }
  };

  if (!visible) { return null; }
  const foreground = themer.getColor('content2.foreground');
  return (
    <View ref={cardRef} collapsable={false} onLayout={checkVisibility} testID={`promotion-${app.id}-${placement}`} style={[styles.card, { backgroundColor: themer.getColor('content2.background') }]}>
      <View style={styles.header}>
        <Image source={app.icon} style={styles.icon} accessible={false} />
        <Text style={[styles.title, { color: foreground }]}>{placement === 'home' ? t('promotions.meet', { app: app.name }) : app.name}</Text>
        {placement === 'home' && (
          <Pressable onPress={() => handleAction(true)} disabled={busy} accessibilityRole="button" accessibilityLabel={t('promotions.dismiss', { app: app.name })} accessibilityState={{ disabled: busy }} style={styles.close}>
            <Image source={require('../assets/images/x.png')} style={styles.closeIcon} tintColor={foreground} accessible={false} />
          </Pressable>
        )}
      </View>
      <Text style={[styles.description, { color: foreground }]}>{t(`promotions.${app.id}.description`)}</Text>
      <Pressable onPress={() => handleAction(false)} disabled={busy} accessibilityRole="link" accessibilityHint={t('promotions.opensBrowser')} accessibilityState={{ disabled: busy, busy }} style={styles.action}>
        <Text style={[styles.actionText, { color: foreground, opacity: busy ? 0.5 : 1 }]}>{t('promotions.discover', { app: app.name })}</Text>
      </Pressable>
    </View>
  );
});

PromotedAppCard.displayName = 'PromotedAppCard';

const styles = StyleSheet.create({
  card: { padding: 16, borderRadius: 12 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  icon: { width: 44, height: 44, borderRadius: 10, backgroundColor: '#FFFFFF' },
  title: { flex: 1, fontSize: 18, fontWeight: 'bold', flexShrink: 1 },
  close: { width: 44, minHeight: 44, alignItems: 'center', justifyContent: 'center' },
  closeIcon: { width: 16, height: 16 },
  description: { fontSize: 15, lineHeight: 22, marginTop: 12 },
  action: { minHeight: 44, justifyContent: 'center', alignSelf: 'flex-start', marginTop: 4 },
  actionText: { fontSize: 15, fontWeight: 'bold', textDecorationLine: 'underline' },
});

export default PromotedAppCard;
