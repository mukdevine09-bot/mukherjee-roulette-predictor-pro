package com.mukherjee.roulettepredictor;
import android.app.Activity;
import android.os.Bundle;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.webkit.WebSettings;
public class MainActivity extends Activity {
 @Override public void onCreate(Bundle savedInstanceState) {
  super.onCreate(savedInstanceState);
  WebView view = new WebView(this);
  view.setWebViewClient(new WebViewClient());
  WebSettings settings = view.getSettings();
  settings.setJavaScriptEnabled(true);
  settings.setDomStorageEnabled(true);
  view.setBackgroundColor(0xff08111f);
  setContentView(view);
  view.loadUrl("file:///android_asset/index.html");
 }
}
