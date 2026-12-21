package games.bytequest.academy;

import com.google.android.play.core.assetpacks.AssetPackLocation;
import com.google.android.play.core.assetpacks.AssetPackManager;
import com.google.android.play.core.assetpacks.AssetPackManagerFactory;
import com.google.android.play.core.assetpacks.AssetPackStateUpdateListener;
import com.google.android.play.core.assetpacks.model.AssetPackStatus;
import java.io.*;
import java.util.Collections;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.TimeUnit;

// Called on WebView's resource thread, only for paths matched by LocalContent.
public final class PlayActivity extends GameActivity {
    @Override protected InputStream asset(String path) throws IOException {
        if (!path.startsWith("labs/") || path.equals("labs/core.js")) return super.asset(path);
        String name = path.substring(5, path.length() - 3);
        AssetPackManager manager = AssetPackManagerFactory.getInstance(this);
        AssetPackLocation location = manager.getPackLocation(name);
        if (location == null) {
            CountDownLatch done = new CountDownLatch(1);
            AssetPackStateUpdateListener listener = state -> {
                if (!name.equals(state.name())) return;
                switch (state.status()) {
                    case AssetPackStatus.WAITING_FOR_WIFI:
                    case AssetPackStatus.REQUIRES_USER_CONFIRMATION:
                        manager.showConfirmationDialog(this);
                        break;
                    case AssetPackStatus.COMPLETED:
                    case AssetPackStatus.FAILED:
                    case AssetPackStatus.CANCELED:
                        done.countDown();
                }
            };
            manager.registerListener(listener);
            try {
                manager.fetch(Collections.singletonList(name)).addOnFailureListener(e -> done.countDown());
                done.await(2, TimeUnit.MINUTES);
            } catch (InterruptedException ex) {
                Thread.currentThread().interrupt();
            } finally {
                manager.unregisterListener(listener);
            }
            location = manager.getPackLocation(name);
        }
        if (location == null) throw new IOException("Lab unavailable. Check Play connectivity and retry.");
        if (location.assetsPath() == null) return super.asset(path);
        return new FileInputStream(new File(location.assetsPath(),path));
    }
}
