package io.github.gvelazcamp.twa;
import android.app.Activity;
import android.app.AlertDialog;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.graphics.Color;
import android.view.KeyEvent;
import android.view.WindowManager;
import android.webkit.*;
import android.widget.*;

/** Experimental reconstruction of the v19 TV launcher, not original source. */
public class TvActivity extends Activity {
 private static final String URL="https://girayadivina.com/index.html?tele=1";
 private WebView web;
 private boolean error;
 private final int bg=Color.rgb(22,11,36);
 @Override public void onCreate(Bundle state){
  super.onCreate(state);
  if(Build.VERSION.SDK_INT>=33)getOnBackInvokedDispatcher().registerOnBackInvokedCallback(0,this::back);
  getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
  getWindow().getDecorView().setSystemUiVisibility(0x1006);openRoom();
 }
 private boolean allowed(Uri u){return u!=null&&"https".equals(u.getScheme())&&"girayadivina.com".equals(u.getHost())&&u.getPath()!=null&&u.getPath().startsWith("/");}
 private void openRoom(){
  if(web!=null){web.destroy();web=null;}
  error=false;web=new WebView(this);web.setBackgroundColor(bg);
  WebSettings s=web.getSettings();
  s.setJavaScriptEnabled(true);s.setDomStorageEnabled(true);s.setMediaPlaybackRequiresUserGesture(false);
  s.setAllowFileAccess(false);s.setAllowContentAccess(false);s.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
  s.setSupportMultipleWindows(false);s.setUseWideViewPort(true);s.setLoadWithOverviewMode(true);
  WebView.setWebContentsDebuggingEnabled(false);
  web.setWebChromeClient(new WebChromeClient());
  web.setWebViewClient(new WebViewClient(){
   @Override public boolean shouldOverrideUrlLoading(WebView v,WebResourceRequest r){return !allowed(r.getUrl());}
   @Override public boolean shouldOverrideUrlLoading(WebView v,String url){return !allowed(Uri.parse(url));}
   @Override public void onPageFinished(WebView v,String url){v.requestFocus();}
   @Override public void onReceivedError(WebView v,WebResourceRequest r,WebResourceError e){if(r.isForMainFrame())showError();}
   @Override public void onReceivedHttpError(WebView v,WebResourceRequest r,WebResourceResponse e){if(r.isForMainFrame())showError();}
  });
  setContentView(web);web.requestFocus();web.loadUrl(URL);
 }
 private void showError(){
  if(error||isFinishing())return;error=true;
  LinearLayout box=new LinearLayout(this);box.setOrientation(LinearLayout.VERTICAL);box.setPadding(64,64,64,64);box.setBackgroundColor(bg);
  TextView text=new TextView(this);text.setText("No pudimos abrir Sala TV. Revisá la conexión a internet y volvé a intentar.");text.setTextColor(Color.WHITE);text.setTextSize(24);box.addView(text);
  Button retry=new Button(this);retry.setText("Volver a intentar");retry.setOnClickListener(v->openRoom());box.addView(retry);
  Button exit=new Button(this);exit.setText("Salir");exit.setOnClickListener(v->finish());box.addView(exit);
  setContentView(box);retry.requestFocus();
 }
 @Override public boolean dispatchKeyEvent(KeyEvent e){
  if(!error&&web!=null){
   String action=null;
   switch(e.getKeyCode()){
    case KeyEvent.KEYCODE_DPAD_UP:action="up";break;
    case KeyEvent.KEYCODE_DPAD_DOWN:action="down";break;
    case KeyEvent.KEYCODE_DPAD_LEFT:action="left";break;
    case KeyEvent.KEYCODE_DPAD_RIGHT:action="right";break;
    case KeyEvent.KEYCODE_DPAD_CENTER:case KeyEvent.KEYCODE_ENTER:action="select";break;
   }
   if(action!=null){if(e.getAction()==KeyEvent.ACTION_DOWN)web.evaluateJavascript("window.gyaTVRemote && window.gyaTVRemote('"+action+"')",null);return true;}
  }
  return super.dispatchKeyEvent(e);
 }
 private void back(){if(web!=null&&!error)web.evaluateJavascript("!!(window.gyaTVBack && window.gyaTVBack())",v->{if(!"true".equals(v)&&!isFinishing())confirmExit();});else confirmExit();}
 @Override public void onBackPressed(){back();}
 private void confirmExit(){new AlertDialog.Builder(this).setTitle("Sala TV").setMessage("Salir cerrará la sala y la partida actual.").setPositiveButton("Seguir jugando",(d,w)->{if(web!=null)web.requestFocus();}).setNeutralButton("Nueva sala",(d,w)->openRoom()).setNegativeButton("Salir",(d,w)->finish()).show();}
 @Override public void onPause(){super.onPause();if(web!=null)web.onPause();}
 @Override public void onResume(){super.onResume();if(web!=null)web.onResume();}
 @Override public void onDestroy(){if(web!=null){web.destroy();web=null;}super.onDestroy();}
}
