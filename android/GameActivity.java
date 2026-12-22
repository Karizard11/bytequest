package games.bytequest.academy;

import android.app.Activity;
import android.content.Intent;
import android.content.ActivityNotFoundException;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.util.Base64;
import android.view.WindowInsets;
import android.text.InputType;
import android.view.inputmethod.EditorInfo;
import android.view.inputmethod.InputConnection;
import android.view.inputmethod.InputMethodManager;
import android.webkit.*;
import android.widget.FrameLayout;
import android.widget.Toast;
import java.io.*;
import java.util.Collections;

public class GameActivity extends Activity {
    private static final String ORIGIN = "https://appassets.androidplatform.net";
    private static final String HOME = ORIGIN + "/assets/index.html";
    private static boolean homePage(String url) {
        return HOME.equals(url) || (url != null && url.startsWith(HOME + "#"));
    }
    private static final int IMPORT = 21, EXPORT = 22;
    private WebView game;
    private boolean codeKeyboard = true;
    private WebMessagePort exports;
    private ValueCallback<Uri[]> picker;
    private ByteArrayOutputStream chunks;
    private String filename;
    private byte[] pendingFile;

    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        FrameLayout root = new FrameLayout(this);
        root.setBackgroundColor(Color.rgb(16, 21, 47));
        if (Build.VERSION.SDK_INT >= 30) {
            getWindow().setDecorFitsSystemWindows(false);
            root.setOnApplyWindowInsetsListener((v, insets) -> {
                android.graphics.Insets safe = insets.getInsets(WindowInsets.Type.systemBars()
                        | WindowInsets.Type.displayCutout() | WindowInsets.Type.ime());
                v.setPadding(safe.left, safe.top, safe.right, safe.bottom);
                return WindowInsets.CONSUMED;
            });
        }
        game = new WebView(this) {
            @Override public InputConnection onCreateInputConnection(EditorInfo attrs) {
                InputConnection connection = super.onCreateInputConnection(attrs);
                if (connection != null && codeKeyboard &&
                        (attrs.inputType & InputType.TYPE_MASK_CLASS) == InputType.TYPE_CLASS_TEXT) {
                    attrs.inputType &= ~(InputType.TYPE_TEXT_FLAG_AUTO_CORRECT |
                            InputType.TYPE_TEXT_FLAG_CAP_CHARACTERS | InputType.TYPE_TEXT_FLAG_CAP_WORDS |
                            InputType.TYPE_TEXT_FLAG_CAP_SENTENCES);
                    attrs.inputType |= InputType.TYPE_TEXT_FLAG_NO_SUGGESTIONS;
                    // Preserve WebView's multiline variation and Enter action.
                    attrs.imeOptions |= EditorInfo.IME_FLAG_NO_PERSONALIZED_LEARNING;
                    attrs.initialCapsMode = 0;
                }
                return connection;
            }
        };
        game.setBackgroundColor(Color.rgb(16, 21, 47));
        root.addView(game, new FrameLayout.LayoutParams(-1, -1));
        setContentView(root);
        WebSettings settings = game.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setBlockNetworkLoads(true);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        settings.setMediaPlaybackRequiresUserGesture(true);
        game.setWebViewClient(new LocalContent());
        game.setWebChromeClient(new WebChromeClient() {
            @Override public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> cb,
                                                       FileChooserParams params) {
                if (!homePage(view.getUrl())) return false;
                if (picker != null) picker.onReceiveValue(null);
                picker = cb;
                Intent open = new Intent(Intent.ACTION_OPEN_DOCUMENT)
                    .setType("*/*").addCategory(Intent.CATEGORY_OPENABLE);
                try { startActivityForResult(open, IMPORT); }
                catch (ActivityNotFoundException e) {
                    picker.onReceiveValue(null);
                    picker = null;
                    notice("No document picker is available.");
                }
                return true;
            }
        });
        if (Build.VERSION.SDK_INT >= 33) {
            getOnBackInvokedDispatcher().registerOnBackInvokedCallback(0, this::back);
        }
        game.loadUrl(HOME);
    }

    protected InputStream asset(String path) throws IOException {
        return getAssets().open(path, android.content.res.AssetManager.ACCESS_STREAMING);
    }

    // Only these eight APK assets can be requested. No file:// access or remote fallback.
    private final class LocalContent extends WebViewClient {
        @Override public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest req) {
            String url = req.getUrl().toString();
            if (url.startsWith(ORIGIN + "/assets/") && "GET".equals(req.getMethod())) {
                String path = url.substring((ORIGIN + "/assets/").length());
                boolean page = path.equals("index.html");
                if (page || path.matches("labs/(core|science|ml|solar|PHP|Ruby|studio)\\.js")) {
                    try {
                        return new WebResourceResponse(page ? "text/html" : "text/javascript",
                            "UTF-8", asset(path));
                    } catch (IOException ignored) { }
                }
            }
            return new WebResourceResponse("text/plain", "UTF-8", 404, "Not Found",
                Collections.emptyMap(), new ByteArrayInputStream(new byte[0]));
        }

        @Override public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest req) {
            return req.isForMainFrame() && !homePage(req.getUrl().toString());
        }

        @Override public void onPageFinished(WebView view, String url) {
            if (!homePage(url)) return;
            if (exports != null) exports.close();
            WebMessagePort[] ports = view.createWebMessageChannel();
            exports = ports[0];
            exports.setWebMessageCallback(new WebMessagePort.WebMessageCallback() {
                @Override public void onMessage(WebMessagePort port, WebMessage message) {
                    if (port == exports && homePage(view.getUrl())) receive(message.getData());
                }
            });
            view.postWebMessage(new WebMessage("bytequest-export", new WebMessagePort[]{ports[1]}),
                                Uri.parse(ORIGIN));
        }
    }

    // Send only the top-level game a private port. Student previews receive no Android bridge.
    private void receive(String part) {
        if (part != null && part.matches("haptic:(run|hit|win|level)")) {
            game.performHapticFeedback(part.equals("haptic:run")
                ? android.view.HapticFeedbackConstants.KEYBOARD_TAP
                : android.view.HapticFeedbackConstants.VIRTUAL_KEY);
            return;
        }
        if ("keyboard:on".equals(part) || "keyboard:off".equals(part)) {
            boolean next = "keyboard:on".equals(part);
            if (next != codeKeyboard) {
                codeKeyboard = next;
                getSystemService(InputMethodManager.class).restartInput(game);
            }
            return;
        }
        if (pendingFile != null || part == null) return;
        if (part.startsWith("file:")) {
            String name = part.substring(5);
            if (!name.matches("ByteQuest-(\\d{4}-\\d{2}-\\d{2}\\.json|Trophy\\.png|playtest-\\d{4}-\\d{2}-\\d{2}T\\d{4}\\.csv|Portfolio\\.zip)")) return;
            filename = name;
            chunks = new ByteArrayOutputStream();
        } else if (chunks != null && part.equals("end")) {
            pendingFile = chunks.toByteArray();
            chunks = null;
            String mime = filename.endsWith(".png") ? "image/png" : filename.endsWith(".csv") ? "text/csv" : filename.endsWith(".zip") ? "application/zip" : "application/json";
            Intent create = new Intent(Intent.ACTION_CREATE_DOCUMENT).setType(mime)
                    .addCategory(Intent.CATEGORY_OPENABLE).putExtra(Intent.EXTRA_TITLE, filename);
            try { startActivityForResult(create, EXPORT); }
            catch (ActivityNotFoundException e) {
                pendingFile = null;
                notice("No document picker is available.");
            }
        } else if (chunks != null) {
            try {
                if (part.length() > 65536) throw new IllegalArgumentException();
                byte[] bytes = Base64.decode(part, Base64.NO_WRAP);
                if (chunks.size() + bytes.length > 24 * 1024 * 1024) throw new IllegalArgumentException();
                chunks.write(bytes, 0, bytes.length);
            } catch (IllegalArgumentException e) {
                chunks = null;
                notice("Could not prepare this export.");
            }
        }
    }

    @Override protected void onActivityResult(int request, int result, Intent data) {
        super.onActivityResult(request, result, data);
        Uri uri = result == RESULT_OK && data != null ? data.getData() : null;
        if (uri != null && !"content".equals(uri.getScheme())) uri = null;
        if (request == IMPORT && picker != null) {
            picker.onReceiveValue(uri == null ? null : new Uri[]{uri});
            picker = null;
        } else if (request == EXPORT) {
            byte[] bytes = pendingFile;
            pendingFile = null;
            if (uri == null) return;
            if (bytes == null) { notice("Please export again."); return; }
            final Uri target = uri;
            new Thread(() -> {
                try (OutputStream stream = getContentResolver().openOutputStream(target, "wt")) {
                    if (stream == null) throw new IOException();
                    stream.write(bytes);
                } catch (IOException | RuntimeException e) {
                    runOnUiThread(() -> notice("Export failed. Try a different folder."));
                    return;
                }
                runOnUiThread(() -> notice("Export saved."));
            }, "ByteQuest-export").start();
        }
    }

    private void notice(String text) { Toast.makeText(this, text, Toast.LENGTH_LONG).show(); }
    private void back() {
        game.evaluateJavascript("window.questBack && window.questBack()", value -> {
            if (!"true".equals(value)) moveTaskToBack(true);
        });
    }
    @Override public void onBackPressed() { back(); }
    @Override protected void onPause() {
        game.evaluateJavascript("window.dispatchEvent(new Event('blur'));window.dispatchEvent(new Event('questPause'))", null);
        game.onPause();
        game.pauseTimers();
        super.onPause();
    }
    @Override protected void onResume() {
        super.onResume();
        game.resumeTimers();
        game.onResume();
        game.evaluateJavascript("window.dispatchEvent(new Event('questResume'))", null);
    }
    @Override protected void onDestroy() {
        if (picker != null) picker.onReceiveValue(null);
        if (exports != null) exports.close();
        ((FrameLayout)game.getParent()).removeView(game);
        game.destroy();
        super.onDestroy();
    }
}
