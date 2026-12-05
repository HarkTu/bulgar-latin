package com.anysoftkeyboard.languagepack.bulgarlatin;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;

/**
 * Приемник, по който AnySoftKeyboard открива езиковия пакет (вж. AndroidManifest.xml). Не прави нищо:
 * същото като PackBroadcastReceiverBase в addons/base на AnySoftKeyboard.
 */
public class PackBroadcastReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context context, Intent intent) {
    }
}
